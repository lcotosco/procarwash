import {
  fail, randomToken, sha256, hashPassword, checkPassword, requirePassword,
  requireDocument, requireText, requireEmail, idempotent,
} from '../util.js';

const RECOVERY_MESSAGE = 'Si el correo está registrado, recibirás un enlace';
const LINK_TTL_SECONDS = 15 * 60;
const BAD_LOGIN = () => fail(401, 'INVALID_CREDENTIALS', 'Credenciales incorrectas');
const DUPLICATE = () => fail(409, 'USER_EXISTS', 'Usuario se encuentra registrado');

export function auth({ db, clock, providers, baseUrl }) {
  function openSession(kind, userId, deviceId = null) {
    const token = randomToken();
    db.run('INSERT INTO sessions VALUES (?, ?, ?, ?)', sha256(token), kind, userId, deviceId);
    return token;
  }

  const usableLink = (token) => {
    const row = db.get('SELECT * FROM reset_tokens WHERE token_hash = ?', sha256(String(token ?? '')));
    const age = row ? Math.floor((clock.now() - row.issued) / 1000) : Infinity;
    if (!row || row.used || age > LINK_TTL_SECONDS) fail(410, 'LINK_UNUSABLE', 'Enlace caducado y/o utilizado');
    return row;
  };

  return {
    register(body, key) {
      const { docType, docNumber } = requireDocument(body.docType, body.docNumber);
      const names = requireText(body.names, 'names');
      const surnames = requireText(body.surnames, 'surnames');
      if (!/^9\d{8}$/.test(body.phone ?? '')) fail(422, 'INVALID_PHONE', 'Celular no válido', 'phone');
      const email = requireEmail(body.email);
      const passHash = hashPassword(requirePassword(body.password));
      return db.tx(() => idempotent(db, `register:${docType}:${docNumber}`, key, () => {
        if (db.get('SELECT 1 FROM clients WHERE (doc_type = ? AND doc_number = ?) OR email = ?', docType, docNumber, email)) DUPLICATE();
        const { lastInsertRowid } = db.run(
          'INSERT INTO clients (doc_type, doc_number, names, surnames, phone, email, pass_hash) VALUES (?,?,?,?,?,?,?)',
          docType, docNumber, names, surnames, body.phone, email, passHash);
        return { status: 201, body: { id: Number(lastInsertRowid), message: 'Registro exitoso' } };
      }));
    },

    loginClient({ docType, docNumber, password }) {
      const row = db.get('SELECT * FROM clients WHERE doc_type = ? AND doc_number = ?', String(docType), String(docNumber ?? '').toUpperCase());
      if (!row || !checkPassword(password, row.pass_hash)) BAD_LOGIN();
      return { status: 200, body: { token: openSession('client', row.id), names: row.names, pushEnabled: !!row.push_enabled } };
    },

    loginStaff({ username, password }, deviceId) {
      if (!deviceId || !db.get('SELECT 1 FROM devices WHERE id = ?', deviceId)) {
        fail(403, 'UNKNOWN_DEVICE', 'Dispositivo no reconocido');
      }
      const row = db.get('SELECT * FROM staff WHERE doc_number = ?', String(username ?? '').toUpperCase());
      if (!row || row.status !== 'Activo' || !checkPassword(password, row.pass_hash)) BAD_LOGIN();
      return {
        status: 200,
        body: { token: openSession('staff', row.id, deviceId), names: row.names, role: row.role, mustChangePassword: !!row.must_change },
      };
    },

    changeStaffPassword(user, { password }) {
      const passHash = hashPassword(requirePassword(password));
      db.run('UPDATE staff SET pass_hash = ?, must_change = 0 WHERE id = ?', passHash, user.id);
      return { status: 200, body: { message: 'Contraseña actualizada' } };
    },

    /** Solo los clientes reciben enlace; la respuesta es idéntica para cualquier correo. */
    recover({ email }) {
      const row = db.get('SELECT id, email FROM clients WHERE email = ?', String(email ?? '').trim().toLowerCase());
      if (row) {
        const token = randomToken();
        db.run('INSERT INTO reset_tokens (token_hash, client_id, issued) VALUES (?, ?, ?)', sha256(token), row.id, clock.now());
        providers.sendEmail(row.email, 'Recuperar contraseña', `${baseUrl()}/cliente.html#reset=${token}`);
      }
      return { status: 202, body: { message: RECOVERY_MESSAGE } };
    },

    reset({ token, password }) {
      return db.tx(() => {
        const row = usableLink(token);
        const passHash = hashPassword(requirePassword(password));
        db.run('UPDATE clients SET pass_hash = ? WHERE id = ?', passHash, row.client_id);
        db.run('UPDATE reset_tokens SET used = 1 WHERE token_hash = ?', row.token_hash);
        db.run("DELETE FROM sessions WHERE kind = 'client' AND user_id = ?", row.client_id);
        return { status: 200, body: { message: 'Contraseña actualizada' } };
      });
    },

    /** Resuelve el token de sesión y verifica dispositivo y estado del trabajador. */
    authenticate(token, deviceId) {
      const session = token && db.get('SELECT * FROM sessions WHERE token_hash = ?', sha256(token));
      if (!session) fail(401, 'UNAUTHENTICATED', 'Sesión no válida');
      if (session.kind === 'client') return { kind: 'client', id: session.user_id, role: 'Cliente' };
      if (session.device_id !== deviceId) fail(403, 'UNKNOWN_DEVICE', 'Dispositivo no reconocido');
      const row = db.get('SELECT id, role, status, must_change FROM staff WHERE id = ?', session.user_id);
      if (row.status !== 'Activo') fail(401, 'UNAUTHENTICATED', 'Sesión no válida');
      return { kind: 'staff', id: row.id, role: row.role, mustChange: !!row.must_change };
    },

    logout(token) {
      db.run('DELETE FROM sessions WHERE token_hash = ?', sha256(token));
      return { status: 200, body: {} };
    },
  };
}
