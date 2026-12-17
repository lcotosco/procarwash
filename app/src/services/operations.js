// Recepción (HU-05), lavado (HU-04), caja (HU-06) y correcciones del administrador (HU-08).
import { floorMinute, peruDate, peruDateTime } from '../clock.js';
import { fail, idempotent, sha256, sign } from '../util.js';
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
const OUT_OF_WINDOW = 'QR fuera del horario de atención';

/** Comisión en centavos sobre el precio pagado; mitad hacia arriba con aritmética entera. */
export const commissionFor = (vehicle, cents) => Math.floor((cents * COMMISSION[vehicle] * 2 + 100) / 200);

function parsePhoto(photo) {
  const data = Buffer.from(String(photo?.data ?? ''), 'base64');
  const jpeg = data.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]));
  const png = data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (!jpeg && !png) fail(415, 'UNSUPPORTED_PHOTO', 'Solo se admiten fotografías JPEG o PNG', 'photos');
  if (data.length > MAX_PHOTO_BYTES) fail(413, 'PHOTO_TOO_LARGE', 'La fotografía supera los 10 MB', 'photos');
  return { mime: jpeg ? 'image/jpeg' : 'image/png', data };
}

export function operations({ db, clock, realtime, notify, providers, booking }) {
  const setStatus = (id, status) => {
    db.run('UPDATE attentions SET status = ?, version = version + 1 WHERE reservation_id = ?', status, id);
    db.run('INSERT INTO history (reservation_id, status, at) VALUES (?, ?, ?)', id, status, clock.now());
  };
  const reservation = (id) =>
    db.get('SELECT * FROM reservations WHERE id = ?', Number(id)) ?? fail(404, 'NOT_FOUND', 'Atención no encontrada');
  const attention = (id) => db.get('SELECT * FROM attentions WHERE reservation_id = ?', id);
  const publish = (r, status) => realtime.emit(r.client_id, { type: 'status', id: r.id, status, at: clock.now() });
  const secret = () => db.secret();
  const ticketFor = (r, qr) => sign(secret(), `ticket:${r.id}:${qr}`);

  /** Valida el estado de la reserva y la ventana de escaneo (15 min antes a 10 min después, inclusive). */
  function admit(r) {
    if (r.status === 'atendida') fail(422, 'QR_ALREADY_USED', QR_UNAVAILABLE);
    if (r.status === 'cancelada') fail(422, 'QR_REVOKED', QR_UNAVAILABLE);
    if (r.status === 'no_asistio' && !r.reverted_until) fail(422, 'QR_NO_SHOW', QR_UNAVAILABLE);
    const now = floorMinute(clock.now());
    if (now < r.starts_at - SCAN_BEFORE || now > (r.reverted_until ?? r.starts_at + SCAN_AFTER)) {
      fail(422, 'QR_OUT_OF_WINDOW', OUT_OF_WINDOW);
    }
    const code = db.get("SELECT token FROM qr WHERE reservation_id = ? AND status = 'vigente'", r.id);
    if (!code) fail(422, 'QR_REVOKED', QR_UNAVAILABLE);
    return {
      id: r.id, ticket: ticketFor(r, code.token), vehicle: r.vehicle, package: r.package, date: r.date, hour: r.hour,
    };
  }

  function receiptOf(paymentId) {
    const p = db.get(`
      SELECT p.*, r.date, r.hour, a.plate, c.doc_type, c.doc_number
      FROM payments p JOIN reservations r ON r.id = p.reservation_id
      JOIN attentions a ON a.reservation_id = r.id JOIN clients c ON c.id = r.client_id WHERE p.id = ?`, paymentId);
    if (!p) fail(404, 'NOT_FOUND', 'Pago no encontrado');
    return {
      number: `B001-${String(p.id).padStart(8, '0')}`, date: peruDateTime(p.paid_at),
      document: `${p.doc_type} ${p.doc_number}`, plate: p.plate, vehicle: p.vehicle, package: p.package,
      service: `Lavado ${p.package} - ${p.vehicle}`, total: soles(p.total), received: soles(p.received), change: soles(p.change),
    };
  }

  return {
    /**
     * El escaneo solo valida: el QR se consume al guardar el ingreso. Si el ingreso no se guarda,
     * el QR sigue disponible hasta el fin de la ventana. También sirve la selección manual por reserva.
     */
    scan(user, { qr, reservationId }) {
      return db.tx(() => {
        if (reservationId !== undefined) {
          const r = db.get('SELECT * FROM reservations WHERE id = ?', Number(reservationId)) ?? fail(422, 'NO_RESERVATION', 'Reserva no encontrada');
          const result = admit(r);
          db.run('INSERT INTO manual_scans VALUES (?, ?, ?)', r.id, user.id, clock.now());
          return { status: 200, body: result };
        }
        if (!booking.validQr(qr)) fail(422, 'QR_INVALID', QR_UNAVAILABLE);
        const code = db.get('SELECT * FROM qr WHERE token = ?', String(qr));
        if (!code || code.status === 'invalidado') fail(422, 'QR_REVOKED', QR_UNAVAILABLE);
        if (code.status === 'usado') fail(422, 'QR_ALREADY_USED', QR_UNAVAILABLE);
        return { status: 200, body: admit(reservation(code.reservation_id)) };
      });
    },

    /** Reservas del cliente (por documento) pendientes de ingreso hoy, para el QR ilegible. */
    search(user, { doc }) {
      const number = String(doc ?? '').trim().toUpperCase();
      if (!number) fail(422, 'INVALID_DOCUMENT', 'Indica el documento del cliente', 'doc');
      const rows = db.all(`
        SELECT r.id, r.date, r.hour, r.vehicle, r.package, s.names || ' ' || s.surnames AS washer
        FROM reservations r JOIN clients c ON c.id = r.client_id JOIN staff s ON s.id = r.washer_id
        WHERE c.doc_number = ? AND r.date = ? AND (r.status = 'reservada' OR (r.status = 'no_asistio' AND r.reverted_until IS NOT NULL))
        ORDER BY r.starts_at, r.id`, number, peruDate(clock.now()));
      return { status: 200, body: { reservations: rows } };
    },

    intake(user, id, body, key) {
      const plate = typeof body.plate === 'string' ? body.plate.trim().toUpperCase() : '';
      if (!plate) fail(422, 'PLATE_REQUIRED', 'Para continuar, debe ingresar placa del automóvil', 'plate');
      if (!/^[A-Z0-9]{3}-[A-Z0-9]{3}$/.test(plate)) fail(422, 'INVALID_PLATE', 'Placa con formato inválido', 'plate');
      const note = String(body.note ?? '');
      if ([...note].length > 100) fail(422, 'NOTE_TOO_LONG', 'La nota admite máximo 100 caracteres', 'note');
      const list = Array.isArray(body.photos) ? body.photos : [];
      if (list.length > 3) fail(422, 'TOO_MANY_PHOTOS', 'Máximo 3 fotografías', 'photos');
      const photos = list.map(parsePhoto);
      return db.tx(() => idempotent(db, `intake:${id}`, key, () => {
        const r = db.get('SELECT * FROM reservations WHERE id = ?', Number(id));
        if (!r) fail(422, 'NO_RESERVATION', 'Solo se atienden reservas generadas por la aplicación');
        const code = db.get("SELECT token FROM qr WHERE reservation_id = ? AND status = 'vigente'", r.id);
        if (r.status !== 'reservada' && !(r.status === 'no_asistio' && r.reverted_until) || !code) {
          fail(422, 'QR_UNAVAILABLE', QR_UNAVAILABLE);
        }
        if (String(body.ticket ?? '') !== ticketFor(r, code.token)) fail(422, 'QR_NOT_SCANNED', 'Primero escanea el QR de la reserva');
        db.run("INSERT INTO attentions (reservation_id, status, received_by, ticket_hash) VALUES (?, 'Ingreso pendiente', ?, ?)",
          r.id, user.id, sha256(String(body.ticket)));
        for (const p of photos) db.run('INSERT INTO photos (reservation_id, mime, data) VALUES (?, ?, ?)', r.id, p.mime, p.data);
        db.run('UPDATE attentions SET plate = ?, note = ?, no_damage = ? WHERE reservation_id = ?', plate, note, photos.length ? 0 : 1, r.id);
        db.run("UPDATE qr SET status = 'usado' WHERE token = ?", code.token);
        db.run("UPDATE reservations SET status = 'atendida' WHERE id = ?", r.id);
        setStatus(r.id, 'En espera');
        publish(r, 'En espera');
        return { status: 201, body: { id: r.id, status: 'En espera', damage: photos.length ? 'Con fotografías' : 'Sin daños visibles', photos: photos.length, plate } };
      }));
    },

    getAttention(id) {
      const r = reservation(id);
      const a = attention(r.id) ?? fail(404, 'NOT_FOUND', 'Atención no encontrada');
      const photos = db.all('SELECT id, mime, length(data) AS bytes FROM photos WHERE reservation_id = ?', r.id);
      return {
        status: 200,
        body: { id: r.id, status: a.status, version: a.version, plate: a.plate, note: a.note, noDamage: !!a.no_damage, washerId: r.washer_id, photos },
      };
    },

    myAttentions(user) {
      const rows = db.all(`
        SELECT r.id, r.date, r.hour, r.vehicle, r.package, a.plate, a.status, a.version
        FROM reservations r JOIN attentions a ON a.reservation_id = r.id
        WHERE r.washer_id = ? AND a.status <> 'Ingreso pendiente' AND (r.date = ? OR a.status <> 'Cerrado')
        ORDER BY r.starts_at, r.id`, user.id, peruDate(clock.now()));
      return { status: 200, body: { attentions: rows } };
    },

    changeStatus(user, id, { status, version }, key) {
      return db.tx(() => idempotent(db, `status:${user.id}:${id}`, key, () => {
        const r = reservation(id);
        if (r.washer_id !== user.id) fail(403, 'NOT_ASSIGNED', 'La atención no está asignada a usted');
        const a = attention(r.id);
        if (r.status === 'no_asistio' || a?.status === 'Cerrado') fail(403, 'ATTENTION_CLOSED', 'La atención no admite cambios');
        if (!a) fail(409, 'NOT_STARTED', 'La atención aún no inició');
        if (status === 'Cerrado') fail(403, 'CLOSE_ONLY_BY_PAYMENT', 'La atención se cierra al confirmar el pago');
        if (version !== undefined && Number(version) !== a.version) {
          fail(409, 'VERSION_CONFLICT', 'La atención cambió. Se muestra el estado vigente');
        }
        const current = FLOW.indexOf(a.status);
        if (current < 0 || FLOW.indexOf(status) !== current + 1) fail(409, 'INVALID_TRANSITION', 'Los estados son secuenciales');
        setStatus(r.id, status);
        publish(r, status);
        if (status === 'Listo para recoger') notify.ready(r.id, r.client_id, a.notice_round);
        return { status: 200, body: { id: r.id, status, version: a.version + 1, message: 'Se guardó correctamente' } };
      }));
    },

    cashierList({ plate, hour } = {}) {
      const rows = db.all(`
        SELECT r.id, r.date, r.hour, r.vehicle, r.package, a.plate, a.status, a.notice,
          c.names || ' ' || c.surnames AS client
        FROM reservations r JOIN attentions a ON a.reservation_id = r.id JOIN clients c ON c.id = r.client_id
        WHERE a.status NOT IN ('Ingreso pendiente', 'Cerrado') ORDER BY r.starts_at, r.id`);
      const wantedHour = hour === undefined || hour === '' ? null : Number(String(hour).split(':')[0]);
      const wantedPlate = plate ? String(plate).trim().toUpperCase() : null;
      const found = rows.filter((row) => (!wantedPlate || row.plate === wantedPlate) && (wantedHour === null || row.hour === wantedHour));
      return {
        status: 200,
        body: {
          attentions: found.map(({ notice, ...row }) => ({
            ...row, total: soles(PRICES[row.vehicle][row.package]), payment: 'Pendiente', unnotified: notice === 'AVISO_NO_ENTREGADO',
          })),
        },
      };
    },

    /** El cajero confirma que avisó en persona al cliente: se quita la marca. */
    confirmNotified(user, id) {
      return db.tx(() => {
        const r = reservation(id);
        const a = attention(r.id);
        if (a?.notice !== 'AVISO_NO_ENTREGADO') fail(409, 'NOT_FLAGGED', 'La atención no tiene aviso pendiente');
        db.run("UPDATE attentions SET notice = 'AVISO_CONFIRMADO' WHERE reservation_id = ?", r.id);
        return { status: 200, body: { id: r.id, message: 'Aviso confirmado' } };
      });
    },

    /** El total lo calcula el servidor; cualquier monto "total" enviado se ignora. */
    pay(user, { id, received }, key) {
      return db.tx(() => idempotent(db, `payment:${id}`, key, () => {
        const r = reservation(id);
        const a = attention(r.id);
        if (db.get('SELECT 1 FROM payments WHERE reservation_id = ?', r.id)) fail(409, 'ORDER_ALREADY_PAID', 'La atención ya fue pagada');
        if (a?.status !== 'Listo para recoger') fail(409, 'ORDER_NOT_READY', 'Solo se cobra una atención "Listo para recoger"');
        const total = PRICES[r.vehicle][r.package];
        const cash = Math.round(Number(received) * 100);
        if (!Number.isSafeInteger(cash) || cash < total) fail(422, 'INSUFFICIENT_CASH', 'El efectivo recibido no cubre el total', 'received');
        const now = clock.now();
        const { lastInsertRowid } = db.run(
          `INSERT INTO payments (reservation_id, washer_id, vehicle, package, total, received, change, commission, paid_at, paid_date, cashier_id)
           VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
          r.id, r.washer_id, r.vehicle, r.package, total, cash, cash - total, commissionFor(r.vehicle, total), now, peruDate(now), user.id);
        const paymentId = Number(lastInsertRowid);
        setStatus(r.id, 'Cerrado');
        db.run('UPDATE attentions SET notice = NULL WHERE reservation_id = ?', r.id); // la marca se quita al cobrar
        publish(r, 'Cerrado');
        const receipt = receiptOf(paymentId);
        // Si la emisión falla, el pago permanece y la boleta queda pendiente de reimpresión.
        let receiptStatus = 'EMITIDA';
        try {
          providers.printReceipt(receipt);
        } catch {
          receiptStatus = 'PENDIENTE_REIMPRESION';
        }
        db.run('INSERT INTO receipts (payment_id, status) VALUES (?, ?)', paymentId, receiptStatus);
        return {
          status: 201,
          body: {
            id: paymentId, payment: 'Pagado', total: soles(total), received: soles(cash), change: soles(cash - total),
            receiptStatus, receipt,
          },
        };
      }));
    },

    /** Reimprimir no es anular: el pago y su número de boleta no cambian. */
    reprint(user, id) {
      const receipt = receiptOf(Number(id));
      try {
        providers.printReceipt(receipt);
      } catch {
        fail(502, 'RECEIPT_SERVICE_ERROR', 'El servicio de boletas no responde. Reintente');
      }
      db.run('UPDATE receipts SET status = ?, attempts = attempts + 1 WHERE payment_id = ?', 'EMITIDA', Number(id));
      return { status: 200, body: { receiptStatus: 'EMITIDA', receipt } };
    },

    receipt(user, id) {
      const status = db.get('SELECT status FROM receipts WHERE payment_id = ?', Number(id))?.status ?? 'EMITIDA';
      return { status: 200, body: { receiptStatus: status, receipt: receiptOf(Number(id)) } };
    },

    // ---- Operaciones del administrador ----

    /** Lleva la atención a un estado anterior, con quién, cuándo y motivo, y avisa al cliente. */
    correct(user, id, { status, reason }) {
      const motive = typeof reason === 'string' ? reason.trim() : '';
      if (!motive) fail(422, 'REASON_REQUIRED', 'Indica el motivo de la corrección', 'reason');
      return db.tx(() => {
        const r = reservation(id);
        const a = attention(r.id);
        if (!a || a.status === 'Cerrado') fail(409, 'ATTENTION_CLOSED', 'No se puede corregir una atención cerrada');
        const target = FLOW.slice(0, 4).indexOf(status);
        if (target < 0 || target >= FLOW.indexOf(a.status)) fail(409, 'INVALID_CORRECTION', 'Solo se puede volver a un estado anterior');
        const before = a.status;
        setStatus(r.id, status);
        db.run('UPDATE attentions SET notice = NULL, notice_round = notice_round + 1 WHERE reservation_id = ?', r.id);
        db.run('INSERT INTO corrections (reservation_id, kind, user_id, at, reason, from_status, to_status) VALUES (?, ?, ?, ?, ?, ?, ?)',
          r.id, 'ATTENTION', user.id, clock.now(), motive, before, status);
        publish(r, status);
        notify.push(`correction:${r.id}:${a.version + 1}`, r.client_id, `Tu atención fue actualizada a '${status}'.`);
        return { status: 200, body: { id: r.id, status, from: before, version: a.version + 1 } };
      });
    },

    corrections(id) {
      const rows = db.all('SELECT * FROM corrections WHERE reservation_id = ? ORDER BY id', Number(id));
      return { status: 200, body: { corrections: rows } };
    },

    /** La reserva vuelve a poder escanearse durante 10 minutos. No aplica a atenciones ya iniciadas. */
    revertNoShow(user, id) {
      return db.tx(() => {
        booking.sweepNoShows();
        const r = reservation(id);
        if (r.status === 'atendida' || attention(r.id)) fail(409, 'ATTENTION_STARTED', 'La atención ya inició o está cerrada');
        if (r.status !== 'no_asistio') fail(409, 'NOT_NO_SHOW', 'La reserva no está en "No asistió"');
        const until = floorMinute(clock.now()) + SCAN_AFTER;
        db.run("UPDATE reservations SET status = 'reservada', reverted_until = ? WHERE id = ?", until, r.id);
        db.run('INSERT INTO corrections (reservation_id, kind, user_id, at, reason, from_status, to_status) VALUES (?, ?, ?, ?, ?, ?, ?)',
          r.id, 'NO_SHOW', user.id, clock.now(), 'Reversión de "No asistió"', 'No asistió', 'Reservada');
        return { status: 200, body: { id: r.id, status: 'Reservada', scanUntil: peruDateTime(until) } };
      });
    },

    noShows() {
      booking.sweepNoShows();
      const rows = db.all(`
        SELECT r.id, r.date, r.hour, r.vehicle, r.package, c.names || ' ' || c.surnames AS client, c.doc_number AS doc
        FROM reservations r JOIN clients c ON c.id = r.client_id
        WHERE r.status = 'no_asistio' AND r.date >= ? ORDER BY r.starts_at DESC, r.id`, peruDate(clock.now() - 86_400_000));
      return { status: 200, body: { reservations: rows } };
    },

    /** Atenciones en curso, para que el administrador las corrija. */
    openAttentions() {
      const rows = db.all(`
        SELECT r.id, r.date, r.hour, r.vehicle, r.package, a.plate, a.status
        FROM reservations r JOIN attentions a ON a.reservation_id = r.id
        WHERE a.status IN ('En espera', 'En lavado', 'En secado', 'Listo para recoger') ORDER BY r.starts_at, r.id`);
      return { status: 200, body: { attentions: rows } };
    },

    /** Incidencia de caja (por ejemplo, caída de internet): solo se registra, no autoriza la entrega. */
    incident(user, { reason }) {
      const motive = typeof reason === 'string' ? reason.trim() : '';
      if (!motive) fail(422, 'REASON_REQUIRED', 'Indica el motivo de la incidencia', 'reason');
      const { lastInsertRowid } = db.run('INSERT INTO incidents (user_id, at, reason) VALUES (?, ?, ?)', user.id, clock.now(), motive);
      return { status: 201, body: { id: Number(lastInsertRowid), at: peruDateTime(clock.now()), reason: motive } };
    },

    incidents() {
      return { status: 200, body: { incidents: db.all('SELECT * FROM incidents ORDER BY id DESC LIMIT 50') } };
    },
  };
}
