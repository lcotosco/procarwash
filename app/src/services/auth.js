import {
  fail, randomToken, sha256, hashPassword, checkPassword, requirePassword,
  requireDocument, requireText, requireEmail, idempotent,
} from '../util.js';

const RECOVERY_MESSAGE = 'Si el correo está registrado, recibirás un enlace';
const LINK_TTL_SECONDS = 15 * 60;
const MAX_ATTEMPTS = 3;
const LOCK_MS = 60 * 60_000;
const RECOVERY_LIMIT = 3;
const DAY_MS = 24 * 60 * 60_000;
const BAD_LOGIN = () => fail(401, 'INVALID_CREDENTIALS', 'Credenciales incorrectas');
const LOCKED = () => fail(423, 'ACCOUNT_LOCKED', 'Cuenta bloqueada. Vuelve a intentarlo en 1 hora');
const DUPLICATE = () => fail(409, 'USER_EXISTS', 'Usuario se encuentra registrado');

export function auth({ db, clock, providers, baseUrl }) {
  function openSession(kind, userId, deviceId = null) {
    const token = randomToken();
    db.run('INSERT INTO sessions (token_hash, kind, user_id, device_id) VALUES (?, ?, ?, ?)', sha256(token), kind, userId, deviceId);
    return token;
  }

  const usableLink = (token) => {
    const row = db.get('SELECT * FROM reset_tokens WHERE token_hash = ?', sha256(String(token ?? '')));
    const age = row ? Math.floor((clock.now() - row.issued) / 1000) : Infinity;
    if (!row || row.used || age > LINK_TTL_SECONDS) fail(410, 'LINK_UNUSABLE', 'Enlace caducado y/o utilizado');
    return row;
  };

  /** Un correo que falla se reintenta; el resultado nunca cambia la respuesta al usuario. */
  function sendWithRetry(to, subject, text, attempts = 3) {
    for (let i = 0; i < attempts; i++) {
      try {
        providers.sendEmail(to, subject, text);
        return true;
      } catch { /* se reintenta */ }
    }
    return false;
  }

  return {
    register(body, key) {
      const { docType, docNumber } = requireDocument(body.docType, body.docNumber);
      const names = requireText(body.names, 'names');
      const surnames = requireText(body.surnames, 'surnames');
      if (!/^9\d{8}$/.test(body.phone ?? '')) fail(422, 'INVALID_PHONE', 'Celular no válido', 'phone');
      const email = requireEmail(body.email);
      const passHash = hashPassword(requirePassword(body.password));
      return db.tx(() => idempotent(db, `register:${docType}:${docNumber}`, key, () => {
        const taken = db.get('SELECT 1 FROM clients WHERE (doc_type = ? AND doc_number = ?) OR email = ?', docType, docNumber, email)
          // El documento de un trabajador (activo o inactivo) no puede ser de un cliente.
          ?? db.get('SELECT 1 FROM staff WHERE doc_type = ? AND doc_number = ?', docType, docNumber);
        if (taken) DUPLICATE();
        const { lastInsertRowid } = db.run(
          'INSERT INTO clients (doc_type, doc_number, names, surnames, phone, email, pass_hash) VALUES (?,?,?,?,?,?,?)',
          docType, docNumber, names, surnames, body.phone, email, passHash);
        return { status: 201, body: { id: Number(lastInsertRowid), message: 'Registro exitoso' } };
      }));
    },

    /** Tras 3 fallos seguidos la cuenta se bloquea 1 hora y se avisa por correo. */
    loginClient({ docType, docNumber, password }) {
      const row = db.get('SELECT * FROM clients WHERE doc_type = ? AND doc_number = ?', String(docType), String(docNumber ?? '').toUpperCase());
      const now = clock.now();
      if (row?.locked_until && now < row.locked_until) LOCKED();
      if (!row || !checkPassword(password, row.pass_hash)) {
        if (row) {
          const attempts = row.failed_attempts + 1;
          if (attempts >= MAX_ATTEMPTS) {
            db.run('UPDATE clients SET failed_attempts = 0, locked_until = ? WHERE id = ?', now + LOCK_MS, row.id);
            sendWithRetry(row.email, 'Cuenta bloqueada', 'Bloqueamos tu cuenta por 3 intentos fallidos. Podrás ingresar en 1 hora o cambiar tu contraseña con el enlace de recuperación.');
          } else {
            db.run('UPDATE clients SET failed_attempts = ? WHERE id = ?', attempts, row.id);
          }
        }
        BAD_LOGIN();
      }
      db.run('UPDATE clients SET failed_attempts = 0, locked_until = NULL WHERE id = ?', row.id);
      return { status: 200, body: { token: openSession('client', row.id), names: row.names, pushEnabled: !!row.push_enabled } };
    },

    /** El bloqueo del trabajador no vence con el tiempo: lo levanta el administrador al restablecer la clave. */
    loginStaff({ username, password }, deviceId) {
      if (!deviceId || !db.get('SELECT 1 FROM devices WHERE id = ?', deviceId)) {
        fail(403, 'UNKNOWN_DEVICE', 'Dispositivo no reconocido');
      }
      const row = db.get('SELECT * FROM staff WHERE doc_number = ?', String(username ?? '').toUpperCase());
      if (row?.status === 'Activo' && row.locked) LOCKED();
      if (!row || row.status !== 'Activo' || !checkPassword(password, row.pass_hash)) {
        if (row?.status === 'Activo') {
          const attempts = row.failed_attempts + 1;
          db.run('UPDATE staff SET failed_attempts = ?, locked = ? WHERE id = ?', attempts >= MAX_ATTEMPTS ? 0 : attempts, attempts >= MAX_ATTEMPTS ? 1 : 0, row.id);
        }
        BAD_LOGIN();
      }
      if (row.must_change && row.temp_expires && clock.now() > row.temp_expires) {
        fail(401, 'TEMP_PASSWORD_EXPIRED', 'La clave temporal venció. Pide al administrador que la restablezca');
      }
      db.run('UPDATE staff SET failed_attempts = 0 WHERE id = ?', row.id);
      return {
        status: 200,
        body: { token: openSession('staff', row.id, deviceId), names: row.names, role: row.role, mustChangePassword: !!row.must_change },
      };
    },

    changeStaffPassword(user, { password }) {
      const passHash = hashPassword(requirePassword(password));
      db.run('UPDATE staff SET pass_hash = ?, must_change = 0, temp_expires = NULL WHERE id = ?', passHash, user.id);
      return { status: 200, body: { message: 'Contraseña actualizada' } };
    },

    /** Solo los clientes reciben enlace; la respuesta es idéntica para cualquier correo (salvo el límite de 3 cada 24 h). */
    recover({ email }) {
      const row = db.get('SELECT id, email FROM clients WHERE email = ?', String(email ?? '').trim().toLowerCase());
      if (row) {
        const now = clock.now();
        const recent = db.get('SELECT COUNT(*) n FROM reset_tokens WHERE client_id = ? AND issued > ?', row.id, now - DAY_MS).n;
        if (recent >= RECOVERY_LIMIT) fail(429, 'TOO_MANY_REQUESTS', 'Demasiadas solicitudes. Inténtalo más tarde');
        db.run('UPDATE reset_tokens SET used = 1 WHERE client_id = ? AND used = 0', row.id); // un enlace nuevo anula los anteriores
        const token = randomToken();
        db.run('INSERT INTO reset_tokens (token_hash, client_id, issued) VALUES (?, ?, ?)', sha256(token), row.id, now);
        sendWithRetry(row.email, 'Recuperar contraseña', `${baseUrl()}/cliente.html#reset=${token}`);
      }
      return { status: 202, body: { message: RECOVERY_MESSAGE } };
    },

    reset({ token, password }) {
      return db.tx(() => {
        const row = usableLink(token);
        const passHash = hashPassword(requirePassword(password));
        db.run('UPDATE clients SET pass_hash = ?, failed_attempts = 0, locked_until = NULL WHERE id = ?', passHash, row.client_id);
        db.run('UPDATE reset_tokens SET used = 1 WHERE token_hash = ?', row.token_hash);
        db.run("UPDATE sessions SET revoked = 1 WHERE kind = 'client' AND user_id = ?", row.client_id);
        return { status: 200, body: { message: 'Contraseña actualizada' } };
      });
    },

    /** Resuelve el token de sesión y verifica dispositivo y estado del trabajador. */
    authenticate(token, deviceId) {
      const session = token && db.get('SELECT * FROM sessions WHERE token_hash = ?', sha256(token));
      if (!session) fail(401, 'UNAUTHENTICATED', 'Sesión no válida');
      if (session.revoked) fail(401, 'SESSION_REVOKED', 'Sesión no válida');
      if (session.kind === 'client') return { kind: 'client', id: session.user_id, role: 'Cliente' };
      if (session.device_id !== deviceId) fail(403, 'UNKNOWN_DEVICE', 'Dispositivo no reconocido');
      if (!db.get('SELECT 1 FROM devices WHERE id = ?', deviceId)) fail(401, 'SESSION_REVOKED', 'Sesión no válida');
      const row = db.get('SELECT id, role, status, must_change FROM staff WHERE id = ?', session.user_id);
      if (row.status !== 'Activo') fail(401, 'SESSION_REVOKED', 'Sesión no válida');
      return { kind: 'staff', id: row.id, role: row.role, mustChange: !!row.must_change };
    },

    logout(token) {
      db.run('DELETE FROM sessions WHERE token_hash = ?', sha256(token));
      return { status: 200, body: {} };
    },
  };
}
