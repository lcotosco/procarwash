import { randomBytes, randomInt, scryptSync, timingSafeEqual, createHash, createHmac } from 'node:crypto';

export class ApiError extends Error {
  constructor(status, code, message, field) {
    super(message);
    Object.assign(this, { status, code, field });
  }
}
export const fail = (status, code, message, field) => { throw new ApiError(status, code, message, field); };

export const randomToken = () => randomBytes(24).toString('hex');
export const sign = (secret, text) => createHmac('sha256', secret).update(text).digest('hex').slice(0, 16);
export const sha256 = (text) => createHash('sha256').update(text).digest('hex');

export function hashPassword(password) {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString('hex')}$${scryptSync(password, salt, 32, { N: 4096 }).toString('hex')}`;
}
export function checkPassword(password, stored) {
  const [, salt, hash] = stored.split('$');
  return timingSafeEqual(scryptSync(String(password), Buffer.from(salt, 'hex'), 32, { N: 4096 }), Buffer.from(hash, 'hex'));
}

/** 6 a 8 caracteres con letra, número y carácter especial. */
export function requirePassword(password) {
  const ok = typeof password === 'string' && password.length >= 6 && password.length <= 8
    && /\p{L}/u.test(password) && /\d/.test(password) && /[^\p{L}\d\s]/u.test(password);
  if (!ok) fail(422, 'PASSWORD_FORMAT', 'Contraseña no cumple formato', 'password');
  return password;
}

/** Clave temporal de 8 caracteres alfanuméricos (letras y números). */
export function temporaryPassword() {
  const sets = ['ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz', '23456789'];
  const all = sets.join('');
  const chars = sets.map((s) => s[randomInt(s.length)]);
  while (chars.length < 8) chars.push(all[randomInt(all.length)]);
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}

export function requireDocument(docType, docNumber) {
  const rule = { DNI: /^\d{8}$/, CE: /^[A-Za-z0-9]{9,12}$/ }[docType];
  if (!rule) fail(422, 'INVALID_DOCUMENT', 'Tipo de documento no válido', 'docType');
  if (!rule.test(docNumber ?? '')) fail(422, 'INVALID_DOCUMENT', 'Número de documento no válido', 'docNumber');
  return { docType, docNumber: String(docNumber).toUpperCase() };
}

export function requireText(value, field, max = 60) {
  const text = typeof value === 'string' ? value.trim() : '';
  if (!text || text.length > max) fail(422, 'INVALID_FIELD', `Campo obligatorio (máximo ${max})`, field);
  return text;
}

export function requireEmail(value) {
  const email = typeof value === 'string' ? value.trim().toLowerCase() : '';
  if (email.length > 60 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) fail(422, 'INVALID_EMAIL', 'Correo no válido', 'email');
  return email;
}

/** Guarda la primera respuesta de una clave de idempotencia. Se invoca dentro de una transacción. */
export function idempotent(db, scope, key, fn) {
  if (!key) return fn();
  const saved = db.get('SELECT status, body FROM idempotency WHERE scope = ? AND key = ?', scope, key);
  if (saved) return { status: saved.status, body: JSON.parse(saved.body) };
  const result = fn();
  db.run('INSERT INTO idempotency VALUES (?, ?, ?, ?)', scope, key, result.status, JSON.stringify(result.body));
  return result;
}
