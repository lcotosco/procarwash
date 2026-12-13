// HU-03: Estados y notificación en tiempo real
import { test } from 'node:test';
import { performance } from 'node:perf_hooks';
import { env, assert } from './helpers.js';
import { uiTest } from './ui.js';
import { clientLogin } from './browser.js';
import { slotStart } from '../src/clock.js';

/** Cliente con una atención en `state` lista para el siguiente paso. */
async function setup(t, state = 'En secado', { push = true } = {}) {
  const e = await env(t);
  const washer = await e.staff('Lavador');
  const reception = await e.staff('Recepcionista');
  const client = await e.client({ push });
  const r = await e.attend(state, { client, washer, reception });
  const ready = async () => assert.equal((await e.move(washer, r.id, 'Listo para recoger')).status, 200);
  return { e, washer, reception, client, r, ready };
}
const sent = (e) => [e.providers.push.length, e.providers.sms.length];

uiTest('TC-035 Reflejar cada estado en la app del cliente', async (t, browser) => {
  const { e, washer, client, r } = await setup(t, 'En espera');
  const cashier = await e.staff('Cajero');
  const page = await clientLogin(e, browser, client);
  await page.see('#reservations .status', 'En espera');
  await page.eval('window.__noReload = true');
  for (const status of ['En lavado', 'En secado', 'Listo para recoger']) {
    const saved = Date.now();
    await e.move(washer, r.id, status);
    await page.see('#reservations .status', status, 5000);
    assert.ok(Date.now() - saved <= 5000);
  }
  await e.pay(cashier, r.id, 15);
  await page.see('#reservations .status', 'Cerrado', 5000);
  assert.equal(await page.eval('window.__noReload'), true, 'no se recargó la página');
});

test('TC-036 Entregar push dentro del SLA', async (t) => {
  const e = await env(t);
  const washer = await e.staff('Lavador');
  const client = await e.client({ push: true });
  const ids = [];
  e.db.tx(() => {
    for (let i = 0; i < 1000; i++) {
      const date = new Date(Date.UTC(2027, 0, 1 + i)).toISOString().slice(0, 10);
      const { lastInsertRowid } = e.db.run(
        "INSERT INTO reservations (client_id, washer_id, date, hour, starts_at, vehicle, package, status) VALUES (?,?,?,10,?,'SUV','Básico','atendida')",
        client.id, washer.id, date, slotStart(date, 10));
      e.db.run("INSERT INTO attentions (reservation_id, status) VALUES (?, 'En secado')", lastInsertRowid);
      ids.push(Number(lastInsertRowid));
    }
  });
  const times = [];
  for (const id of ids) {
    const start = performance.now();
    await e.move(washer, id, 'Listo para recoger');
    times.push(performance.now() - start);
  }
  assert.equal(e.providers.push.length, 1000);
  const p99 = times.sort((a, b) => a - b)[989];
  t.diagnostic(`p99 local con proveedor simulado: ${p99.toFixed(1)} ms`);
  assert.ok(p99 <= 5000);
});

test('TC-037 Enviar SMS si el push no está permitido', async (t) => {
  const { e, ready } = await setup(t, 'En secado', { push: false });
  await ready();
  assert.deepEqual(sent(e), [0, 1]);
  assert.equal(e.providers.sms[0].to, '987654321');
});

test('TC-038 Enviar SMS si falla el proveedor de push', async (t) => {
  const { e, ready } = await setup(t);
  e.providers.pushConfig.mode = 'error';
  const saved = e.clock.now();
  await ready();
  await e.clock.advance(30_000);
  assert.deepEqual(sent(e), [0, 1]);
  assert.ok(e.providers.sms[0].at - saved <= 30_000);
});

test('TC-039 No duplicar el aviso ante reprocesos', async (t) => {
  const { e, client, r, ready } = await setup(t);
  await ready();
  e.app.notify.ready(`ready:${r.id}`, client.id);
  await e.clock.advance(60_000);
  assert.deepEqual(sent(e), [1, 0]);
});

test('TC-040 Impedir ver la atención de otro cliente', async (t) => {
  const { e, r } = await setup(t);
  const intruder = await e.client({ doc: '70000001' });
  const res = await e.api('GET', `/api/client/attentions/${r.id}`, { user: intruder });
  assert.equal(res.status, 404);
  assert.equal(res.body.plate, undefined);
  assert.equal(res.body.status, undefined);
});

test('TC-104 No enviar SMS si el push se entrega', async (t) => {
  const { e, ready } = await setup(t);
  await ready();
  await e.clock.advance(60_000);
  assert.deepEqual(sent(e), [1, 0]);
});

test('TC-105 Enviar SMS si el push no responde', async (t) => {
  const { e, ready } = await setup(t);
  e.providers.pushConfig.mode = 'silent';
  const saved = e.clock.now();
  await ready();
  await e.clock.advance(29_999);
  assert.deepEqual(sent(e), [0, 0]);
  await e.clock.advance(5_001);
  assert.deepEqual(sent(e), [0, 1]);
  const delay = e.providers.sms[0].at - saved;
  assert.ok(delay >= 30_000 && delay <= 35_000, `${delay} ms`);
});

test('TC-120 No duplicar el aviso si el push responde tarde', async (t) => {
  const { e, ready } = await setup(t);
  e.providers.pushConfig.mode = 'late';
  e.providers.pushConfig.delayMs = 35_000;
  await ready();
  await e.clock.advance(60_000);
  assert.deepEqual(sent(e), [0, 1]);
});
