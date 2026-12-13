// Recepción (HU-05), lavado (HU-04) y caja (HU-06).
import { floorMinute, peruDate, peruDateTime } from '../clock.js';
import { fail, idempotent, randomToken, sha256 } from '../util.js';
import { SCAN_BEFORE, SCAN_AFTER } from './reservations.js';

export const PRICES = {
  'Sedán': { 'Básico': 1500, 'Completo': 3000 },
  'SUV': { 'Básico': 2000, 'Completo': 4000 },
  'Camioneta': { 'Básico': 2500, 'Completo': 5000 },
};
export const COMMISSION = { 'Sedán': 10, 'SUV': 12, 'Camioneta': 15 };
export const MAX_PHOTO_BYTES = 10_485_760;
const FLOW = ['En espera', 'En lavado', 'En secado', 'Listo para recoger', 'Cerrado'];
const soles = (cents) => cents / 100;
const QR_UNAVAILABLE = 'QR no disponible';

function parsePhoto(photo) {
  const data = Buffer.from(String(photo?.data ?? ''), 'base64');
  const jpeg = data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
  const png = data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (!jpeg && !png) fail(415, 'UNSUPPORTED_PHOTO', 'Solo se admiten fotografías JPEG o PNG', 'photos');
  if (data.length > MAX_PHOTO_BYTES) fail(413, 'PHOTO_TOO_LARGE', 'La fotografía supera los 10 MB', 'photos');
  return { mime: jpeg ? 'image/jpeg' : 'image/png', data };
}

export function operations({ db, clock, realtime, notify }) {
  const setStatus = (id, status) => {
    db.run('UPDATE attentions SET status = ? WHERE reservation_id = ?', status, id);
    db.run('INSERT INTO history (reservation_id, status, at) VALUES (?, ?, ?)', id, status, clock.now());
  };
  const reservation = (id) =>
    db.get('SELECT * FROM reservations WHERE id = ?', Number(id)) ?? fail(404, 'NOT_FOUND', 'Atención no encontrada');
  const attention = (id) => db.get('SELECT * FROM attentions WHERE reservation_id = ?', id);
  const publish = (r, status) => realtime.emit(r.client_id, { type: 'status', id: r.id, status });

  return {
    /** El QR se consume al escanearlo, aunque el ingreso no llegue a guardarse. */
    scan(user, { qr }) {
      return db.tx(() => {
        const code = db.get('SELECT * FROM qr WHERE token = ?', String(qr ?? ''));
        if (!code || code.status === 'invalidado') fail(422, 'QR_REVOKED', QR_UNAVAILABLE);
        if (code.status === 'usado') fail(409, 'QR_ALREADY_USED', QR_UNAVAILABLE);
        const r = reservation(code.reservation_id);
        const now = floorMinute(clock.now());
        if (now < r.starts_at - SCAN_BEFORE || now > r.starts_at + SCAN_AFTER) {
          fail(422, 'QR_OUT_OF_WINDOW', 'El QR solo se puede escanear desde 15 minutos antes hasta 10 minutos después de la hora');
        }
        db.run("UPDATE qr SET status = 'usado' WHERE token = ?", code.token);
        db.run("UPDATE reservations SET status = 'atendida' WHERE id = ?", r.id);
        // El ticket queda solo en la tablet que escaneó: si cierra la app sin guardar, no hay ingreso.
        const ticket = randomToken();
        db.run("INSERT INTO attentions (reservation_id, status, received_by, ticket_hash) VALUES (?, 'Ingreso pendiente', ?, ?)",
          r.id, user.id, sha256(ticket));
        return { status: 200, body: { id: r.id, ticket, vehicle: r.vehicle, package: r.package, date: r.date, hour: r.hour } };
      });
    },

    intake(user, id, body, key) {
      const plate = typeof body.plate === 'string' ? body.plate.trim().toUpperCase() : '';
      if (!plate) fail(422, 'PLATE_REQUIRED', 'Para continuar, debe ingresar placa del automóvil', 'plate');
      if (!/^[A-Z0-9]{3}-[A-Z0-9]{3}$/.test(plate)) fail(422, 'INVALID_PLATE', 'La placa debe tener el formato XXX-XXX', 'plate');
      const note = String(body.note ?? '');
      if ([...note].length > 100) fail(422, 'NOTE_TOO_LONG', 'La nota admite máximo 100 caracteres', 'note');
      const list = Array.isArray(body.photos) ? body.photos : [];
      if (list.length > 3) fail(422, 'TOO_MANY_PHOTOS', 'Máximo 3 fotografías', 'photos');
      const photos = list.map(parsePhoto);
      return db.tx(() => idempotent(db, `intake:${id}`, key, () => {
        const r = reservation(id);
        const a = attention(r.id);
        if (!a || r.status !== 'atendida' || a.ticket_hash !== sha256(String(body.ticket ?? ''))) {
          fail(409, 'NOT_SCANNED', 'Primero escanea el QR de la reserva');
        }
        if (a.status !== 'Ingreso pendiente') fail(409, 'INTAKE_ALREADY_SAVED', 'El ingreso ya fue registrado');
        for (const p of photos) db.run('INSERT INTO photos (reservation_id, mime, data) VALUES (?, ?, ?)', r.id, p.mime, p.data);
        db.run('UPDATE attentions SET plate = ?, note = ?, no_damage = ? WHERE reservation_id = ?', plate, note, photos.length ? 0 : 1, r.id);
        setStatus(r.id, 'En espera');
        publish(r, 'En espera');
        return { status: 201, body: { id: r.id, status: 'En espera', damage: photos.length ? 'Con fotografías' : 'Sin daños visibles', photos: photos.length } };
      }));
    },

    getAttention(id) {
      const r = reservation(id);
      const a = attention(r.id) ?? fail(404, 'NOT_FOUND', 'Atención no encontrada');
      const photos = db.all('SELECT id, mime, length(data) AS bytes FROM photos WHERE reservation_id = ?', r.id);
      return {
        status: 200,
        body: { id: r.id, status: a.status, plate: a.plate, note: a.note, noDamage: !!a.no_damage, washerId: r.washer_id, photos },
      };
    },

    myAttentions(user) {
      const rows = db.all(`
        SELECT r.id, r.date, r.hour, r.vehicle, r.package, a.plate, a.status
        FROM reservations r JOIN attentions a ON a.reservation_id = r.id
        WHERE r.washer_id = ? AND a.status <> 'Ingreso pendiente' AND (r.date = ? OR a.status <> 'Cerrado')
        ORDER BY r.starts_at, r.id`, user.id, peruDate(clock.now()));
      return { status: 200, body: { attentions: rows } };
    },

    changeStatus(user, id, { status }, key) {
      return db.tx(() => idempotent(db, `status:${user.id}:${id}`, key, () => {
        const r = reservation(id);
        if (r.washer_id !== user.id) fail(403, 'NOT_ASSIGNED', 'La atención no está asignada a usted');
        const a = attention(r.id);
        if (r.status === 'no_asistio' || !a || a.status === 'Cerrado') fail(409, 'INVALID_TRANSITION', 'La atención no admite cambios');
        if (status === 'Cerrado') fail(403, 'CLOSE_ONLY_BY_PAYMENT', 'La atención se cierra al confirmar el pago');
        const current = FLOW.indexOf(a.status);
        if (current < 0 || FLOW.indexOf(status) !== current + 1) fail(409, 'INVALID_TRANSITION', 'Los estados son secuenciales');
        setStatus(r.id, status);
        publish(r, status);
        if (status === 'Listo para recoger') notify.ready(`ready:${r.id}`, r.client_id);
        return { status: 200, body: { id: r.id, status, message: 'Se guardó correctamente' } };
      }));
    },

    cashierList() {
      const rows = db.all(`
        SELECT r.id, r.date, r.hour, r.vehicle, r.package, a.plate, a.status,
          c.names || ' ' || c.surnames AS client
        FROM reservations r JOIN attentions a ON a.reservation_id = r.id JOIN clients c ON c.id = r.client_id
        WHERE a.status NOT IN ('Ingreso pendiente', 'Cerrado') ORDER BY r.starts_at, r.id`);
      return {
        status: 200,
        body: { attentions: rows.map((row) => ({ ...row, total: soles(PRICES[row.vehicle][row.package]), payment: 'Pendiente' })) },
      };
    },

    /** El total lo calcula el servidor; cualquier monto "total" enviado se ignora. */
    pay(user, { id, received }) {
      return db.tx(() => {
        const r = reservation(id);
        const a = attention(r.id);
        if (db.get('SELECT 1 FROM payments WHERE reservation_id = ?', r.id)) fail(409, 'ALREADY_PAID', 'La atención ya fue pagada');
        if (a?.status !== 'Listo para recoger') fail(409, 'NOT_READY', 'Solo se cobra una atención "Listo para recoger"');
        const total = PRICES[r.vehicle][r.package];
        const cash = Math.round(Number(received) * 100);
        if (!Number.isSafeInteger(cash) || cash < total) fail(422, 'INSUFFICIENT_CASH', 'El efectivo recibido no cubre el total', 'received');
        const now = clock.now();
        const commission = Math.round(total * COMMISSION[r.vehicle] / 100);
        const { lastInsertRowid } = db.run(
          `INSERT INTO payments (reservation_id, washer_id, vehicle, package, total, received, change, commission, paid_at, paid_date, cashier_id)
           VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
          r.id, r.washer_id, r.vehicle, r.package, total, cash, cash - total, commission, now, peruDate(now), user.id);
        setStatus(r.id, 'Cerrado');
        publish(r, 'Cerrado');
        const paymentId = Number(lastInsertRowid);
        return {
          status: 201,
          body: {
            id: paymentId, payment: 'Pagado',
            total: soles(total), received: soles(cash), change: soles(cash - total),
            receipt: {
              number: `B001-${String(paymentId).padStart(8, '0')}`, date: peruDateTime(now),
              plate: a.plate, service: `Lavado ${r.package} - ${r.vehicle}`, total: soles(total),
            },
          },
        };
      });
    },
  };
}
