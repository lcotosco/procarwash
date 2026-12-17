// HU-08: alta, baja, reactivación y restablecimiento de trabajadores; tablets reconocidas.
import { floorMinute, MINUTE } from '../clock.js';
import {
  fail, hashPassword, temporaryPassword, requireDocument, requireText, requireEmail, idempotent,
} from '../util.js';
import { SCAN_AFTER } from './reservations.js';

export const ROLES = ['Administrador', 'Cajero', 'Lavador', 'Recepcionista'];
export const MIN_ADMINS = 2;
export const TEMP_PASSWORD_HOURS = 48;
const REASSIGNED = 'Tu reserva fue reasignada a otro lavador.';
const CANCELLED = 'Tu reserva fue cancelada por falta de lavador disponible.';
const DEVICE_ID = /^[A-Za-z0-9][A-Za-z0-9-]{1,29}$/;

export function users({ db, clock, providers, notify, booking }) {
  const find = (id) => db.get('SELECT * FROM staff WHERE id = ?', Number(id)) ?? fail(404, 'NOT_FOUND', 'Usuario no encontrado');
  const revokeSessions = (id) => db.run("UPDATE sessions SET revoked = 1 WHERE kind = 'staff' AND user_id = ?", id);

  /** Emite una clave temporal (vence a las 48 h), desbloquea la cuenta y envía los accesos por correo. */
  function issueTemporaryPassword(user) {
    const password = temporaryPassword();
    db.run('UPDATE staff SET pass_hash = ?, must_change = 1, failed_attempts = 0, locked = 0, temp_expires = ? WHERE id = ?',
      hashPassword(password), clock.now() + TEMP_PASSWORD_HOURS * 60 * MINUTE, user.id);
    try {
      providers.sendEmail(user.email, 'Accesos Car Wash', `Usuario: ${user.doc_number} Clave temporal: ${password}`);
      db.run("UPDATE staff SET invitation = 'ENVIADA' WHERE id = ?", user.id);
      return true;
    } catch {
      db.run("UPDATE staff SET invitation = 'PENDIENTE_ENVIO' WHERE id = ?", user.id);
      return false;
    }
  }

  /** Reservas futuras sin ingreso: se reasignan a un lavador libre o se cancelan. */
  function releaseReservations(washerId) {
    const pending = db.all(
      "SELECT * FROM reservations WHERE washer_id = ? AND status = 'reservada' AND starts_at + ? >= ? ORDER BY starts_at, id",
      washerId, SCAN_AFTER, floorMinute(clock.now()));
    return pending.map((r) => {
      const other = db.all("SELECT id FROM staff WHERE role = 'Lavador' AND status = 'Activo' AND id <> ? ORDER BY id", washerId)
        .find((w) => booking.washerFree(w.id, r.date, r.hour));
      if (other) {
        db.run('UPDATE reservations SET washer_id = ? WHERE id = ?', other.id, r.id); // conserva el QR
      } else {
        db.run("UPDATE reservations SET status = 'cancelada' WHERE id = ?", r.id);
        booking.revokeQr(r.id);
      }
      return { eventId: `washer-off:${r.id}:${washerId}`, clientId: r.client_id, message: other ? REASSIGNED : CANCELLED };
    });
  }

  /** Autos pendientes: ingresados en "En espera", "En lavado" o "En secado". "Listo para recoger" no cuenta. */
  const hasPendingCars = (washerId) => db.get(`
    SELECT 1 FROM reservations r JOIN attentions a ON a.reservation_id = r.id
    WHERE r.washer_id = ? AND a.status IN ('En espera', 'En lavado', 'En secado')`, washerId);

  return {
    list() {
      const rows = db.all('SELECT id, doc_type AS docType, doc_number AS docNumber, names, surnames, email, role, status, invitation FROM staff ORDER BY id');
      return { status: 200, body: { users: rows } };
    },

    create(body, key) {
      const { docType, docNumber } = requireDocument(body.docType, body.docNumber);
      const names = requireText(body.names, 'names');
      const surnames = requireText(body.surnames, 'surnames');
      const email = requireEmail(body.email);
      const roles = [body.roles ?? body.role].flat().filter(Boolean);
      if (roles.length !== 1 || !ROLES.includes(roles[0])) fail(422, 'INVALID_ROLE', 'Asigna exactamente un rol', 'role');
      return db.tx(() => idempotent(db, 'user-create', key, () => {
        // El documento de un cliente tampoco puede darse de alta como trabajador.
        if (db.get('SELECT 1 FROM staff WHERE doc_type = ? AND doc_number = ?', docType, docNumber)
          ?? db.get('SELECT 1 FROM clients WHERE doc_type = ? AND doc_number = ?', docType, docNumber)) {
          fail(409, 'USER_EXISTS', 'Usuario se encuentra registrado');
        }
        const { lastInsertRowid } = db.run(
          "INSERT INTO staff (doc_type, doc_number, names, surnames, email, role, pass_hash) VALUES (?,?,?,?,?,?,'-')",
          docType, docNumber, names, surnames, email, roles[0]);
        const id = Number(lastInsertRowid);
        issueTemporaryPassword(find(id));
        return { status: 201, body: { id, status: 'Activo', role: roles[0], invitation: find(id).invitation } };
      }));
    },

    /** Reenvía los accesos con una clave temporal nueva (la anterior deja de funcionar). */
    resendInvitation(id) {
      return db.tx(() => {
        const user = find(id);
        if (user.status !== 'Activo') fail(409, 'INACTIVE_USER', 'El usuario está inactivo');
        const sent = issueTemporaryPassword(user);
        if (!sent) fail(502, 'EMAIL_FAILED', 'No se pudo enviar el correo. Reintente');
        return { status: 200, body: { id: user.id, invitation: 'ENVIADA' } };
      });
    },

    deactivate(id) {
      const notices = [];
      const result = db.tx(() => {
        const user = find(id);
        if (user.status !== 'Activo') fail(409, 'ALREADY_INACTIVE', 'El usuario ya está inactivo');
        if (user.role === 'Administrador'
          && db.get("SELECT COUNT(*) n FROM staff WHERE role = 'Administrador' AND status = 'Activo'").n <= MIN_ADMINS) {
          fail(409, 'MIN_ADMINS', 'Debe haber al menos 2 administradores activos');
        }
        if (user.role === 'Lavador' && hasPendingCars(user.id)) {
          fail(409, 'WASHER_BUSY', 'Lavador con asignación en curso y/o pendiente');
        }
        db.run("UPDATE staff SET status = 'Inactivo' WHERE id = ?", user.id);
        revokeSessions(user.id);
        if (user.role === 'Lavador') notices.push(...releaseReservations(user.id));
        return { status: 200, body: { id: user.id, status: 'Inactivo', reservations: notices.map((n) => n.message) } };
      });
      for (const n of notices) notify.broadcast(n.eventId, n.clientId, n.message); // tras confirmar la transacción
      return result;
    },

    reactivate(id) {
      return db.tx(() => {
        const user = find(id);
        if (user.status !== 'Inactivo') fail(409, 'ALREADY_ACTIVE', 'El usuario ya está activo');
        db.run("UPDATE staff SET status = 'Activo' WHERE id = ?", user.id);
        issueTemporaryPassword(user);
        return { status: 200, body: { id: user.id, status: 'Activo' } };
      });
    },

    resetPassword(id) {
      return db.tx(() => {
        const user = find(id);
        if (user.status !== 'Activo') fail(409, 'INACTIVE_USER', 'El usuario está inactivo');
        revokeSessions(user.id);
        issueTemporaryPassword(user);
        return { status: 200, body: { id: user.id, message: 'Clave temporal enviada por correo' } };
      });
    },

    // ---- Tablets reconocidas ----
    devices() {
      return { status: 200, body: { devices: db.all('SELECT id FROM devices ORDER BY id') } };
    },

    registerDevice({ id }) {
      if (!DEVICE_ID.test(String(id ?? ''))) fail(422, 'INVALID_DEVICE', 'Código de tablet no válido', 'id');
      const added = db.run('INSERT OR IGNORE INTO devices VALUES (?)', String(id)).changes;
      return { status: added ? 201 : 200, body: { id: String(id) } };
    },

    /** Al revocar una tablet se cierran sus sesiones al instante. */
    revokeDevice({ id }) {
      return db.tx(() => {
        if (!db.get('SELECT 1 FROM devices WHERE id = ?', String(id ?? ''))) fail(404, 'NOT_FOUND', 'Tablet no encontrada');
        db.run('DELETE FROM devices WHERE id = ?', String(id));
        db.run('UPDATE sessions SET revoked = 1 WHERE device_id = ?', String(id));
        return { status: 200, body: { id: String(id), message: 'Tablet revocada' } };
      });
    },
  };
}
