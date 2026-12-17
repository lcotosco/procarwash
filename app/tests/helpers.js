import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';
import { openDb } from '../src/db.js';
import { fakeClock, slotStart, MINUTE } from '../src/clock.js';
import { createProviders } from '../src/providers.js';
import { hashPassword } from '../src/util.js';

import { recorder } from './evidence.js';

export { assert };
export const DATE = '2026-12-15';
export const PASSWORD = 'Lava@202';
export const STAFF_PASSWORD = 'Caja@26';
const hashes = new Map();
const hashOf = (p) => hashes.get(p) ?? hashes.set(p, hashPassword(p)).get(p);

export function image(type = 'jpeg', bytes = 1024) {
  const data = Buffer.alloc(bytes, 1);
  Buffer.from(type === 'png' ? [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]
    : type === 'gif' ? [0x47, 0x49, 0x46, 0x38, 0x39, 0x61] : [0xff, 0xd8, 0xff, 0xe0]).copy(data);
  return { data: data.toString('base64') };
}

/** Entorno aislado por caso: base en memoria, reloj controlable y proveedores simulados. */
export async function env(t, start = '2026-12-14 08:00') {
  const clock = fakeClock();
  clock.set(start);
  const db = openDb(':memory:');
  const logs = [];
  const providers = createProviders({ clock, log: (line) => logs.push(line) });
  db.run("INSERT INTO devices VALUES ('TAB-1'), ('TAB-2')");
  let app = createApp({ db, clock, providers });
  const url = await app.listen(0);
  const port = Number(new URL(url).port);
  let up = true;
  const evidence = recorder(t.name);
  t.after(async () => {
    if (up) await app.stop();
    evidence?.write(db, logs);
    db.close();
  });

  const e = {
    db, clock, providers, logs, url,
    get app() { return app; },
    async offline() { if (up) { up = false; await app.stop(); } },
    async online() {
      if (up) return;
      app = createApp({ db, clock, providers });
      await app.listen(port);
      up = true;
    },

    async api(method, path, { body, user, token = user?.token, device = user?.device, key } = {}) {
      const headers = {};
      if (body) headers['content-type'] = 'application/json';
      if (token) headers.authorization = `Bearer ${token}`;
      if (device) headers['x-device-id'] = device;
      if (key) headers['idempotency-key'] = key;
      const response = await fetch(url + path, { method, headers, body: body && JSON.stringify(body) });
      const result = { status: response.status, body: await response.json().catch(() => ({})) };
      evidence?.call(method, path, body, result);
      return result;
    },

    count: (table, where = '1') => db.get(`SELECT COUNT(*) n FROM ${table} WHERE ${where}`).n,

    // ---- Fábricas ----
    async client({ doc = '45678912', docType = 'DNI', email = `c${doc}@dominio.com`, password = PASSWORD, push = false, login = true } = {}) {
      const { lastInsertRowid } = db.run(
        "INSERT INTO clients (doc_type, doc_number, names, surnames, phone, email, pass_hash, push_enabled) VALUES (?,?,'Ana','Pérez','987654321',?,?,?)",
        docType, doc, email, hashOf(password), push ? 1 : 0);
      const user = { id: Number(lastInsertRowid), doc, docType, email, password };
      if (login) user.token = (await e.api('POST', '/api/client/login', { body: { docType, docNumber: doc, password } })).body.token;
      return user;
    },

    async staff(role, { doc, names = role, surnames = 'Prueba', password = STAFF_PASSWORD, mustChange = false, status = 'Activo', device = 'TAB-1', email } = {}) {
      doc ??= String(40200000 + e.count('staff'));
      const { lastInsertRowid } = db.run(
        "INSERT INTO staff (doc_type, doc_number, names, surnames, email, role, status, pass_hash, must_change) VALUES ('DNI',?,?,?,?,?,?,?,?)",
        doc, names, surnames, email ?? `s${doc}@dominio.com`, role, status, hashOf(password), mustChange ? 1 : 0);
      const user = { id: Number(lastInsertRowid), doc, password, device, role, name: `${names} ${surnames}` };
      if (status === 'Activo') user.token = (await e.login(user)).body.token;
      return user;
    },
    login: (user, password = user.password, device = user.device) =>
      e.api('POST', '/api/staff/login', { device, body: { username: user.doc, password } }),

    washers: async () => ({
      juan: await e.staff('Lavador', { doc: '40112233', names: 'Juan', surnames: 'Quispe' }),
      luis: await e.staff('Lavador', { doc: '40112234', names: 'Luis', surnames: 'Rojas' }),
      pedro: await e.staff('Lavador', { doc: '40112235', names: 'Pedro', surnames: 'Díaz' }),
    }),

    book(client, washer, { date = DATE, hour = 10, vehicle = 'Sedán', pack = 'Básico', key } = {}) {
      return e.api('POST', '/api/client/reservations', {
        user: client, key, body: { date, hour, vehicle, package: pack, washerId: washer?.id },
      });
    },
    /** Reserva que debe crearse; devuelve {id, qr}. */
    async booked(client, washer, options) {
      const response = await e.book(client, washer, options);
      assert.equal(response.status, 201, JSON.stringify(response.body));
      return response.body;
    },

    scan: (user, qr) => e.api('POST', '/api/staff/scan', { user, body: { qr } }),
    intake: (user, scanned, extra = {}, key) =>
      e.api('POST', `/api/staff/attentions/${scanned.id}/intake`, { user, key, body: { ticket: scanned.ticket, plate: 'ABC-123', ...extra } }),
    move: (washer, id, status, key) => e.api('POST', `/api/staff/attentions/${id}/status`, { user: washer, key, body: { status } }),
    pay: (user, id, received, extra = {}) => e.api('POST', '/api/staff/payments', { user, body: { id, received, ...extra } }),
    reservation: (id) => db.get('SELECT * FROM reservations WHERE id = ?', id),
    attention: (id) => db.get('SELECT * FROM attentions WHERE reservation_id = ?', id),

    /**
     * Lleva una atención nueva hasta `state` usando la API (el reloj se restaura al final).
     * Requiere que la franja sea futura.
     */
    async attend(state, { client, washer, reception, date = DATE, hour = 10, vehicle = 'Sedán', pack = 'Básico', intake } = {}) {
      const r = await e.booked(client, washer, { date, hour, vehicle, pack });
      const before = clock.now();
      clock.set(slotStart(date, hour) - 5 * MINUTE);
      const scanned = await e.scan(reception, r.qr);
      assert.equal(scanned.status, 200, JSON.stringify(scanned.body));
      const saved = await e.intake(reception, scanned.body, intake);
      assert.equal(saved.status, 201, JSON.stringify(saved.body));
      const flow = ['En espera', 'En lavado', 'En secado', 'Listo para recoger'];
      for (const next of flow.slice(1, flow.indexOf(state) + 1)) {
        assert.equal((await e.move(washer, r.id, next)).status, 200);
      }
      clock.set(before);
      return r;
    },

    /** Pago insertado directamente, para preparar reportes. */
    payment(client, washer, { date, hour = 10, vehicle, pack, total, commission }) {
      const at = slotStart(date, hour);
      const { lastInsertRowid } = db.run(
        "INSERT INTO reservations (client_id, washer_id, date, hour, starts_at, vehicle, package, status) VALUES (?,?,?,?,?,?,?,'atendida')",
        client.id, washer.id, date, hour, at, vehicle, pack);
      db.run(`INSERT INTO payments (reservation_id, washer_id, vehicle, package, total, received, change, commission, paid_at, paid_date, cashier_id)
        VALUES (?,?,?,?,?,?,0,?,?,?,1)`, lastInsertRowid, washer.id, vehicle, pack, total * 100, total * 100, Math.round(commission * 100), at, date);
    },
  };
  return e;
}
