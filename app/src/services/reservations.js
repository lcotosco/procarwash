import { slotStart, floorMinute, peruDate, MINUTE } from '../clock.js';
import { fail, randomToken, idempotent, sign } from '../util.js';

export const HOURS = [9, 10, 11, 12, 15, 16, 17];
export const SLOT_CAPACITY = 3;
export const DAILY_LIMIT = 2;
export const CHANGE_CUTOFF = 120 * MINUTE;
export const SCAN_BEFORE = 15 * MINUTE;
export const SCAN_AFTER = 10 * MINUTE;
export const MIN_ADVANCE = 180 * MINUTE;

export function reservations({ db, clock }) {
  /**
   * Reservas no escaneadas 10 minutos después de la hora pasan a "No asistió" (el cupo no se libera).
   * Si el administrador revirtió la inasistencia, rige su nueva ventana de 10 minutos.
   */
  function sweepNoShows() {
    db.run("UPDATE reservations SET status = 'no_asistio' WHERE status = 'reservada' AND COALESCE(reverted_until, starts_at + ?) < ?",
      SCAN_AFTER, floorMinute(clock.now()));
  }

  /** El QR es un token firmado: `CW-<aleatorio>-<firma>`. */
  const secret = () => db.secret();
  const newQr = (reservationId) => {
    const body = `CW-${randomToken().slice(0, 24)}`;
    const token = `${body}-${sign(secret(), body)}`;
    db.run('INSERT INTO qr (token, reservation_id) VALUES (?, ?)', token, reservationId);
    return token;
  };
  const validQr = (token) => {
    const [, body, signature] = /^(CW-[0-9a-f]{24})-([0-9a-f]{16})$/.exec(String(token ?? '')) ?? [];
    return !!body && signature === sign(secret(), body);
  };
  const revokeQr = (reservationId) =>
    db.run("UPDATE qr SET status = 'invalidado' WHERE reservation_id = ? AND status = 'vigente'", reservationId);

  const washerFree = (washerId, date, hour, exceptId = 0) =>
    !db.get("SELECT 1 FROM reservations WHERE washer_id = ? AND date = ? AND hour = ? AND status <> 'cancelada' AND id <> ?",
      washerId, date, hour, exceptId);
  const slotCount = (date, hour, exceptId = 0) =>
    db.get("SELECT COUNT(*) n FROM reservations WHERE date = ? AND hour = ? AND status <> 'cancelada' AND id <> ?",
      date, hour, exceptId).n;

  /** Lavadores activos libres en la franja. La capacidad real es el mínimo entre 3 y esta cantidad. */
  const freeWashers = (date, hour, exceptId = 0) =>
    db.all("SELECT id FROM staff WHERE role = 'Lavador' AND status = 'Activo' ORDER BY id")
      .filter((w) => washerFree(w.id, date, hour, exceptId));

  /** Valida horario, límite diario, cupo y lavador. Debe ejecutarse dentro de una transacción. */
  function validate(clientId, data, exceptId = 0, { advance = true } = {}) {
    const { vehicle, package: pack, date, washerId } = data;
    const hour = Number(data.hour);
    if (!['Sedán', 'SUV', 'Camioneta'].includes(vehicle)) fail(422, 'INVALID_VEHICLE', 'Tipo de vehículo no permitido', 'vehicle');
    if (!['Básico', 'Completo'].includes(pack)) fail(422, 'INVALID_PACKAGE', 'Paquete no válido', 'package');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? '') || Number.isNaN(slotStart(date, 0))) fail(422, 'INVALID_DATE', 'Fecha no válida', 'date');
    if (!HOURS.includes(hour)) fail(422, 'INVALID_HOUR', 'Horario fuera de atención', 'hour');
    if (slotStart(date, hour) <= clock.now()) fail(422, 'SLOT_IN_PAST', 'El horario ya pasó', 'hour');
    if (advance && floorMinute(clock.now()) > slotStart(date, hour) - MIN_ADVANCE) {
      fail(422, 'TOO_SOON', 'La reserva requiere 3 horas de anticipación', 'hour');
    }
    const daily = db.get("SELECT COUNT(*) n FROM reservations WHERE client_id = ? AND date = ? AND status <> 'cancelada' AND id <> ?",
      clientId, date, exceptId).n;
    if (daily >= DAILY_LIMIT) fail(409, 'DAILY_LIMIT_REACHED', 'Máximo dos reservas por día');
    if (slotCount(date, hour, exceptId) >= SLOT_CAPACITY) fail(409, 'SLOT_FULL', 'No hay cupo en este horario. Elige otra fecha.');
    if (!freeWashers(date, hour, exceptId).length) fail(409, 'NO_WASHER_AVAILABLE', 'No hay lavadores libres en este horario. Elige otra franja.');
    if (!washerId) fail(422, 'WASHER_REQUIRED', 'Selecciona un lavador', 'washerId');
    const washer = db.get("SELECT 1 FROM staff WHERE id = ? AND role = 'Lavador' AND status = 'Activo'", Number(washerId));
    if (!washer || !washerFree(Number(washerId), date, hour, exceptId)) fail(409, 'WASHER_NOT_AVAILABLE', 'El lavador no está disponible');
    return { vehicle, package: pack, date, hour, washerId: Number(washerId), startsAt: slotStart(date, hour) };
  }

  const SELECT = `
    SELECT r.id, r.date, r.hour, r.vehicle, r.package, r.status, r.washer_id AS washerId,
      s.names || ' ' || s.surnames AS washer, a.status AS attention, a.notice AS notice, q.token AS qr,
      (SELECT MAX(at) FROM history h WHERE h.reservation_id = r.id) AS updatedAt
    FROM reservations r
    JOIN staff s ON s.id = r.washer_id
    LEFT JOIN attentions a ON a.reservation_id = r.id
    LEFT JOIN qr q ON q.reservation_id = r.id AND q.status = 'vigente'`;

  /** Estados visibles para el cliente; los estados técnicos no se exponen. */
  function clientView(row) {
    const visible = row.attention && row.attention !== 'Ingreso pendiente' ? row.attention
      : { no_asistio: 'No asistió', cancelada: 'Cancelada' }[row.status] ?? (row.status === 'atendida' ? 'En recepción' : 'Reservada');
    const { attention, status, notice, ...rest } = row;
    return { ...rest, status: visible, notice: notice === 'AVISO_NO_ENTREGADO' ? notice : null, qr: row.status === 'reservada' ? row.qr : null };
  }

  function owned(clientId, id) {
    const row = db.get('SELECT * FROM reservations WHERE id = ? AND client_id = ?', Number(id), clientId);
    if (!row) fail(404, 'NOT_FOUND', 'Reserva no encontrada');
    return row;
  }

  function requireChangeable(row) {
    if (row.status !== 'reservada') fail(409, 'NOT_CHANGEABLE', 'La reserva ya no puede cambiarse');
    if (floorMinute(clock.now()) > row.starts_at - CHANGE_CUTOFF) {
      fail(422, 'CHANGE_TOO_LATE', 'Solo se puede modificar o cancelar hasta 2 horas antes');
    }
  }

  return {
    sweepNoShows, washerFree, slotCount, revokeQr, validQr, freeWashers,

    slots(date) {
      sweepNoShows();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? '')) fail(422, 'INVALID_DATE', 'Fecha no válida', 'date');
      const washers = db.all("SELECT id, names || ' ' || surnames AS name FROM staff WHERE role = 'Lavador' AND status = 'Activo' ORDER BY id");
      const slots = HOURS.map((hour) => {
        const list = washers.map((w) => ({ ...w, available: washerFree(w.id, date, hour) }));
        const open = floorMinute(clock.now()) <= slotStart(date, hour) - MIN_ADVANCE;
        return {
          hour,
          label: `${String(hour).padStart(2, '0')}:00`,
          remaining: open ? Math.max(0, Math.min(SLOT_CAPACITY - slotCount(date, hour), list.filter((w) => w.available).length)) : 0,
          washers: list,
        };
      });
      return { status: 200, body: { date, today: peruDate(clock.now()), slots } };
    },

    create(clientId, body, key) {
      return db.tx(() => idempotent(db, `reservation:${clientId}`, key, () => {
        const r = validate(clientId, body);
        const { lastInsertRowid } = db.run(
          'INSERT INTO reservations (client_id, washer_id, date, hour, starts_at, vehicle, package) VALUES (?,?,?,?,?,?,?)',
          clientId, r.washerId, r.date, r.hour, r.startsAt, r.vehicle, r.package);
        const id = Number(lastInsertRowid);
        return { status: 201, body: { id, qr: newQr(id) } };
      }));
    },

    list(clientId) {
      sweepNoShows();
      const rows = db.all(`${SELECT} WHERE r.client_id = ? ORDER BY r.starts_at DESC, r.id`, clientId);
      return { status: 200, body: { reservations: rows.map(clientView) } };
    },

    get(clientId, id) {
      sweepNoShows();
      owned(clientId, id);
      return { status: 200, body: clientView(db.get(`${SELECT} WHERE r.id = ?`, Number(id))) };
    },

    /** Cambia la reserva; si algo se rechaza, la reserva original y su QR siguen vigentes. */
    update(clientId, id, body) {
      return db.tx(() => {
        const row = owned(clientId, id);
        requireChangeable(row);
        const merged = { vehicle: row.vehicle, package: row.package, date: row.date, hour: row.hour, washerId: row.washer_id, ...body };
        // Las 3 horas de anticipación aplican a una franja nueva, no a cambiar solo el paquete o el vehículo.
        const moved = merged.date !== row.date || Number(merged.hour) !== row.hour;
        const r = validate(clientId, merged, row.id, { advance: moved });
        db.run('UPDATE reservations SET washer_id=?, date=?, hour=?, starts_at=?, vehicle=?, package=? WHERE id=?',
          r.washerId, r.date, r.hour, r.startsAt, r.vehicle, r.package, row.id);
        revokeQr(row.id);
        return { status: 200, body: { id: row.id, qr: newQr(row.id) } };
      });
    },

    cancel(clientId, id) {
      return db.tx(() => {
        const row = owned(clientId, id);
        requireChangeable(row);
        db.run("UPDATE reservations SET status = 'cancelada' WHERE id = ?", row.id);
        revokeQr(row.id);
        return { status: 200, body: { id: row.id, message: 'Reserva cancelada' } };
      });
    },
  };
}
