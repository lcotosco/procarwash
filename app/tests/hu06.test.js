// HU-06: Cálculo de tarifas y cobro
import { test } from 'node:test';
import { env, assert, DATE } from './helpers.js';
import { uiTest } from './ui.js';
import { clientLogin, staffLogin } from './browser.js';

async function setup(t) {
  const e = await env(t);
  const washers = await e.washers();
  const reception = await e.staff('Recepcionista', { device: 'TAB-2' });
  const cashier = await e.staff('Cajero');
  const client = await e.client();
  const attend = (options = {}, state = 'Listo para recoger') =>
    e.attend(state, { client, washer: washers.juan, reception, ...options });
  return { e, ...washers, reception, cashier, client, attend };
}
const paid = (e) => e.count('payments');
const li = (id, rest = '') => `#cashier li[data-id="${id}"] ${rest}`.trim();

async function payOnScreen(page, id, received) {
  await page.fill({ [li(id, 'input')]: received });
  await page.click(li(id, '.pay'));
  await page.waitFor("document.querySelector('#pay-dialog').open");
}

uiTest('TC-063 Calcular las 6 tarifas', async (t, browser) => {
  const { e, cashier, attend } = await setup(t);
  const expected = [
    ['Sedán', 'Básico', 15], ['SUV', 'Básico', 20], ['Camioneta', 'Básico', 25],
    ['Sedán', 'Completo', 30], ['SUV', 'Completo', 40], ['Camioneta', 'Completo', 50],
  ];
  const hours = [9, 10, 11, 12, 15, 16];
  const cases = [];
  for (const [i, [vehicle, pack, total]] of expected.entries()) {
    const client = await e.client({ doc: String(70000000 + i) });
    cases.push({ id: (await attend({ client, vehicle, pack, hour: hours[i] })).id, total });
  }
  const page = await staffLogin(e, browser, cashier);
  for (const { id, total } of cases) await page.see(li(id, '.total'), `S/ ${total.toFixed(2)}`);
  assert.ok(!/cup[oó]n|descuento/i.test(await page.eval('document.querySelector("#view-cashier").innerHTML')));
});

test('TC-064 Ignorar un monto alterado por el cliente', async (t) => {
  const { e, cashier, attend } = await setup(t);
  const r = await attend({ vehicle: 'SUV', pack: 'Completo' });
  const res = await e.pay(cashier, r.id, 40, { total: 1 });
  assert.equal(res.status, 201);
  assert.deepEqual([res.body.total, res.body.change], [40, 0]);
  assert.equal(e.db.get('SELECT total FROM payments').total, 4000);
});

test('TC-065 Denegar caja a roles no autorizados', async (t) => {
  const { e, reception, juan, attend } = await setup(t);
  const r = await attend();
  for (const user of [reception, juan]) assert.equal((await e.pay(user, r.id, 15)).status, 403, user.role);
  assert.equal(paid(e), 0);
});

async function cash(t, received, change, options = {}) {
  const { e, cashier, attend } = await setup(t);
  const r = await attend(options);
  const res = await e.pay(cashier, r.id, received);
  assert.equal(res.status, 201);
  assert.equal(res.body.change, change);
  return { res };
}
test('TC-066 Cobrar con monto exacto', async (t) => {
  const { res } = await cash(t, 15, 0);
  assert.equal(res.body.total, 15);
});
test('TC-067 Calcular el vuelto', async (t) => {
  const { res } = await cash(t, 50, 10, { vehicle: 'SUV', pack: 'Completo' });
  assert.deepEqual([res.body.total, res.body.received], [40, 50]);
});
test('TC-111 Calcular el vuelto en el borde superior', async (t) => {
  const { res } = await cash(t, 15.1, 0.1);
  assert.equal(res.body.total, 15);
});

test('TC-068 Rechazar efectivo insuficiente', async (t) => {
  const { e, cashier, attend } = await setup(t);
  const r = await attend();
  assert.equal((await e.pay(cashier, r.id, 14.9)).status, 422);
  assert.equal(paid(e), 0);
  assert.equal(e.attention(r.id).status, 'Listo para recoger');
});

uiTest('TC-069 Registrar pago, emitir boleta y cerrar', async (t, browser) => {
  const { e, cashier, attend } = await setup(t);
  const r = await attend({ vehicle: 'Camioneta', pack: 'Completo' });
  const page = await staffLogin(e, browser, cashier);
  await page.see(li(r.id), 'Pendiente');
  await payOnScreen(page, r.id, 50);
  assert.equal(await page.text('#pay-total'), 'S/ 50.00');
  assert.equal(await page.text('#pay-received'), 'S/ 50.00');
  assert.equal(await page.text('#pay-change'), 'S/ 0.00');
  await page.click('#pay-confirm');
  await page.see('#receipt', 'Boleta B001-00000001');
  await page.see('#receipt', 'Pagado');
  assert.equal(paid(e), 1);
  assert.equal(e.attention(r.id).status, 'Cerrado');
});

test('TC-070 Rechazar cobro antes de terminar el lavado', async (t) => {
  const { e, cashier, attend } = await setup(t);
  const r = await attend({}, 'En secado');
  assert.equal((await e.pay(cashier, r.id, 20)).status, 409);
  assert.equal(paid(e), 0);
});

test('TC-071 Registrar un solo pago ante concurrencia', async (t) => {
  const { e, cashier, attend } = await setup(t);
  const second = await e.staff('Cajero', { device: 'TAB-2' });
  const r = await attend();
  const results = await Promise.all([e.pay(cashier, r.id, 15), e.pay(second, r.id, 15)]);
  assert.deepEqual(results.map((x) => x.status).sort(), [201, 409]);
  assert.equal((await e.pay(cashier, r.id, 15)).status, 409);
  assert.equal(paid(e), 1);
});

test('TC-072 Impedir anular o editar un pago', async (t) => {
  const { e, cashier, attend } = await setup(t);
  const admin = await e.staff('Administrador');
  const r = await attend();
  const { body } = await e.pay(cashier, r.id, 15);
  const before = e.db.get('SELECT * FROM payments');
  for (const method of ['DELETE', 'PUT']) {
    assert.equal((await e.api(method, `/api/staff/payments/${body.id}`, { user: admin, body: { total: 1 } })).status, 405);
  }
  assert.throws(() => e.db.run('DELETE FROM payments'), /immutable/);
  assert.throws(() => e.db.run('UPDATE payments SET total = 100'), /immutable/);
  assert.deepEqual(e.db.get('SELECT * FROM payments'), before);
});

uiTest('TC-100 Completar el flujo de la reserva al reporte', async (t, browser) => {
  const e = await env(t);
  const juan = await e.staff('Lavador', { names: 'Juan', surnames: 'Quispe' });
  const reception = await e.staff('Recepcionista');
  const cashier = await e.staff('Cajero');
  const admin = await e.staff('Administrador');
  const client = await e.client();

  // 1. Reservar en la app del cliente
  const app = await clientLogin(e, browser, client);
  await app.fill({ '#reservation-form [name=date]': DATE });
  await app.waitFor(`!!document.querySelector('#hour option[value="10"]') && !document.querySelector('#hour option[value="10"]').disabled`);
  await app.fill({ '#hour': 10, '#reservation-form [name=vehicle]': 'SUV', '#reservation-form [name=package]': 'Completo' });
  await app.fill({ '#washer': juan.id });
  await app.click('#reserve-button');
  const qr = await app.waitFor("document.querySelector('#reservations figcaption')?.innerText");

  // 2. Recepción
  e.clock.set(`${DATE} 09:55`);
  const front = await staffLogin(e, browser, reception);
  await front.fill({ '#scan-form [name=qr]': qr });
  await front.click('#scan-form button');
  await front.waitFor("!document.querySelector('#intake-form').hidden");
  await front.fill({ '#intake-form [name=plate]': 'ABC-123' });
  await front.click('#intake-save');
  await front.see('#message', 'En espera');
  const { id } = e.db.get('SELECT id FROM reservations');

  // 3. Lavado
  const washing = await staffLogin(e, browser, juan);
  for (const status of ['En lavado', 'En secado', 'Listo para recoger']) {
    await washing.click(`#washing li[data-id="${id}"] .save`);
    await washing.see(`#washing li[data-id="${id}"] .status`, status);
  }

  // 4. Cobro
  const till = await staffLogin(e, browser, cashier);
  await payOnScreen(till, id, 50);
  assert.equal(await till.text('#pay-change'), 'S/ 10.00');
  await till.click('#pay-confirm');
  await till.see('#receipt', 'Boleta');
  await app.see('#reservations .status', 'Cerrado');

  // 5. Reporte
  const office = await staffLogin(e, browser, admin);
  await office.click('[data-view=report]');
  await office.fill({ '#report-form [name=from]': DATE, '#report-form [name=to]': DATE });
  await office.click('#report-form button');
  await office.see('#report', 'Total en efectivo: S/ 40.00');
  await office.see('#report', 'Comisiones: S/ 4.80');
  assert.equal(e.count('payments'), 1);
  assert.equal(e.attention(id).status, 'Cerrado');
});
