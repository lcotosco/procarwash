// HU-06, HU-07 y correcciones del administrador (HU-08), segunda versión.
import { test } from 'node:test';
import { env, assert, DATE } from './helpers.js';
import { uiTest } from './ui.js';
import { staffLogin } from './browser.js';
import { commissionFor } from '../src/services/operations.js';
import { peru, peruDate } from '../src/clock.js';

const day = (hour, minute = 0) => `${DATE} ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
const cashierList = (e, user, query = '') => e.api('GET', `/api/staff/cashier${query}`, { user });

async function setup(t, { push = false } = {}) {
  const e = await env(t);
  const washers = await e.washers();
  const reception = await e.staff('Recepcionista');
  const cashier = await e.staff('Cajero');
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const client = await e.client({ push });
  return { e, ...washers, reception, cashier, admin, client };
}

// ------------------------------------------------------------------ HU-06

test('TC-137 Reimprimir la boleta sin anular el pago', async (t) => {
  const { e, juan, reception, cashier, client } = await setup(t);
  const r = await e.attend('Listo para recoger', { client, washer: juan, reception, vehicle: 'SUV', pack: 'Completo' });
  e.providers.receiptConfig.mode = 'error';
  const paid = await e.pay(cashier, r.id, 50);
  assert.deepEqual([paid.status, paid.body.receiptStatus], [201, 'PENDIENTE_REIMPRESION']);
  e.providers.receiptConfig.mode = 'ok';
  const again = await e.api('POST', `/api/staff/payments/${paid.body.id}/reprint`, { user: cashier });
  assert.equal(again.status, 200);
  assert.equal(again.body.receipt.number, paid.body.receipt.number, 'mismo número');
  assert.equal(again.body.receipt.total, 40);
  assert.equal(e.count('payments'), 1);
  assert.equal(e.attention(r.id).status, 'Cerrado');
  assert.equal(e.providers.receipts.length, 1);
});

uiTest('TC-138 Rechazar el cobro sin conexión y cobrar al volver la red', async (t, browser) => {
  const { e, juan, reception, cashier, client } = await setup(t);
  const r = await e.attend('Listo para recoger', { client, washer: juan, reception, vehicle: 'SUV', pack: 'Completo' });
  const page = await staffLogin(e, browser, cashier);
  await page.waitFor("!!document.querySelector('#cashier .pay')");
  await page.fill({ '#cashier li input': '50' });
  await e.offline();
  await page.click('#cashier .pay');
  await page.click('#pay-confirm');
  await page.see('#message', 'No se encuentra conectado a una red');
  assert.equal(e.count('payments'), 0);
  await e.online();
  await page.click('#cashier .pay');
  await page.click('#pay-confirm');
  await page.see('#message', 'Pago registrado');
  assert.equal(e.count('payments'), 1);
  assert.equal(e.attention(r.id).status, 'Cerrado');
  assert.equal(e.providers.receipts.length, 1);
});

test('TC-178 Ubicar la atención a cobrar por placa y hora de reserva', async (t) => {
  const { e, juan, luis, reception, cashier, client } = await setup(t);
  const other = await e.client({ doc: '71234567' });
  const a = await e.attend('Listo para recoger', { client, washer: juan, reception, hour: 10, intake: { plate: 'ABC-123' } });
  const b = await e.attend('Listo para recoger', { client: other, washer: luis, reception, hour: 11, intake: { plate: 'XYZ-789' } });
  const hit = await cashierList(e, cashier, '?plate=ABC-123&hour=10');
  assert.deepEqual(hit.body.attentions.map((x) => [x.id, x.total]), [[a.id, 15]]);
  const miss = await cashierList(e, cashier, '?plate=XYZ-789&hour=10');
  assert.deepEqual(miss.body.attentions, []);
  assert.deepEqual((await cashierList(e, cashier, '?plate=xyz-789')).body.attentions.map((x) => x.id), [b.id]);
});

test('TC-179 Emitir la boleta con todos sus datos', async (t) => {
  const { e, juan, reception, cashier, client } = await setup(t);
  const r = await e.attend('Listo para recoger', { client, washer: juan, reception, vehicle: 'SUV', pack: 'Completo', intake: { plate: 'ABC-123' } });
  const paid = await e.pay(cashier, r.id, 50);
  const receipt = (await e.api('GET', `/api/staff/payments/${paid.body.id}/receipt`, { user: cashier })).body.receipt;
  assert.match(receipt.number, /^B001-\d{8}$/);
  assert.match(receipt.date, /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/);
  assert.deepEqual(
    [receipt.document, receipt.plate, receipt.vehicle, receipt.package, receipt.total, receipt.received, receipt.change],
    ['DNI 45678912', 'ABC-123', 'SUV', 'Completo', 40, 50, 10]);
});

test('TC-180 Numerar las boletas de forma correlativa sin repetir', async (t) => {
  const { e, juan, luis, reception, cashier, client } = await setup(t);
  const second = await e.staff('Cajero');
  const other = await e.client({ doc: '71234567' });
  const a = await e.attend('Listo para recoger', { client, washer: juan, reception, hour: 10 });
  const b = await e.attend('Listo para recoger', { client: other, washer: luis, reception, hour: 11, pack: 'Completo' });
  const [x, y] = await Promise.all([e.pay(cashier, a.id, 15), e.pay(second, b.id, 30)]);
  assert.deepEqual([x.status, y.status], [201, 201]);
  const numbers = [x, y].map((r) => Number(r.body.receipt.number.split('-')[1])).sort((m, n) => m - n);
  assert.equal(numbers[1] - numbers[0], 1);
});

uiTest('TC-181 Cancelar el diálogo de pago sin registrar el cobro', async (t, browser) => {
  const { e, juan, reception, cashier, client } = await setup(t);
  const r = await e.attend('Listo para recoger', { client, washer: juan, reception });
  const page = await staffLogin(e, browser, cashier);
  await page.waitFor("!!document.querySelector('#cashier .pay')");
  await page.fill({ '#cashier li input': '20' });
  await page.click('#cashier .pay');
  assert.equal(await page.eval("document.querySelector('#pay-dialog').open"), true);
  await page.click('#pay-cancel');
  assert.equal(await page.eval("document.querySelector('#pay-dialog').open"), false);
  assert.equal(e.count('payments'), 0);
  assert.equal(e.attention(r.id).status, 'Listo para recoger');
  assert.equal(e.providers.receipts.length, 0);
});

test('TC-182 Registrar la incidencia por caída superior a 5 minutos sin autorizar la entrega', async (t) => {
  const { e, juan, reception, admin, client } = await setup(t);
  const r = await e.attend('Listo para recoger', { client, washer: juan, reception });
  const incident = await e.api('POST', '/api/staff/incidents', { user: admin, body: { reason: 'Caída de internet 6 min' } });
  assert.equal(incident.status, 201);
  assert.deepEqual(
    [e.db.get('SELECT user_id u, reason FROM incidents').u, e.db.get('SELECT reason FROM incidents').reason],
    [admin.id, 'Caída de internet 6 min']);
  assert.ok(incident.body.at);
  const close = await e.api('POST', `/api/staff/attentions/${r.id}/correct`, { user: admin, body: { status: 'Cerrado', reason: 'Entregar sin pago' } });
  assert.equal(close.status, 409);
  assert.equal(e.attention(r.id).status, 'Listo para recoger');
  assert.equal(e.count('payments'), 0);
});

test('TC-184 Mantener el pago si falla la emisión de la boleta', async (t) => {
  const { e, juan, reception, cashier, client } = await setup(t);
  const r = await e.attend('Listo para recoger', { client, washer: juan, reception, pack: 'Completo' });
  e.providers.receiptConfig.mode = 'error';
  const paid = await e.pay(cashier, r.id, 30);
  assert.deepEqual([paid.status, paid.body.payment, paid.body.receiptStatus], [201, 'Pagado', 'PENDIENTE_REIMPRESION']);
  assert.equal(e.attention(r.id).status, 'Cerrado');
  assert.equal(e.db.get('SELECT status FROM receipts').status, 'PENDIENTE_REIMPRESION');
  const again = await e.pay(cashier, r.id, 30);
  assert.deepEqual([again.status, again.body.code], [409, 'ORDER_ALREADY_PAID']);
  assert.equal(e.count('payments'), 1);
});

test('TC-208 Emitir la boleta con documento Carnet de Extranjería', async (t) => {
  const { e, juan, reception, cashier } = await setup(t);
  const foreign = await e.client({ docType: 'CE', doc: '001234567', email: 'ce@dominio.com' });
  // La matriz indica "Sedán Básico" con total 25.00, pero la tarifa de 25.00 es Camioneta Básico.
  const r = await e.attend('Listo para recoger', { client: foreign, washer: juan, reception, vehicle: 'Camioneta', intake: { plate: 'XYZ-789' } });
  const paid = await e.pay(cashier, r.id, 30);
  const receipt = paid.body.receipt;
  assert.deepEqual([receipt.document, receipt.plate, receipt.total, receipt.received, receipt.change], ['CE 001234567', 'XYZ-789', 25, 30, 5]);
});

// ------------------------------------------------------------------ HU-07

const report = (e, admin, from, to = from) => e.api('GET', `/api/staff/report?from=${from}&to=${to}`, { user: admin });
/** Pago insertado a la hora exacta de Perú indicada. */
function paidAt(e, washer, client, at, { vehicle = 'Sedán', pack = 'Básico', total = 15 } = {}) {
  const ms = typeof at === 'number' ? at : peru(at);
  const { lastInsertRowid } = e.db.run(
    "INSERT INTO reservations (client_id, washer_id, date, hour, starts_at, vehicle, package, status) VALUES (?,?,?,?,?,?,?,'atendida')",
    client.id, washer.id, peruDate(ms), 100 + e.count('reservations'), ms, vehicle, pack);
  e.db.run(`INSERT INTO payments (reservation_id, washer_id, vehicle, package, total, received, change, commission, paid_at, paid_date, cashier_id)
    VALUES (?,?,?,?,?,?,0,?,?,?,1)`, lastInsertRowid, washer.id, vehicle, pack, total * 100, total * 100, commissionFor(vehicle, total * 100), ms, peruDate(ms));
}

test('TC-139 Validar el rango máximo de 31 días', async (t) => {
  const { e, admin } = await setup(t);
  e.clock.set('2026-12-10 08:00');
  assert.equal((await report(e, admin, '2026-11-09', '2026-12-09')).status, 200);
  const long = await report(e, admin, '2026-11-08', '2026-12-09');
  assert.equal(long.status, 422);
  assert.equal(long.body.totalCash, undefined);
});

test('TC-140 Redondear la comisión a 2 decimales (mitad hacia arriba)', () => {
  const cases = [['Sedán', 10.05, 1.01], ['SUV', 33.33, 4.0], ['Camioneta', 10.1, 1.52], ['SUV', 20, 2.4]];
  for (const [vehicle, price, expected] of cases) {
    const cents = commissionFor(vehicle, Math.round(price * 100));
    assert.equal(cents / 100, expected, `${vehicle} ${price}`);
    assert.equal((cents / 100).toFixed(2), expected.toFixed(2));
  }
});

test('TC-185 Agrupar los pagos por día en hora de Perú', async (t) => {
  const { e, juan, admin, client } = await setup(t);
  e.clock.set('2026-12-11 08:00');
  paidAt(e, juan, client, '2026-12-09 23:59');
  paidAt(e, juan, client, '2026-12-10 00:00');
  const r = await report(e, admin, '2026-12-09', '2026-12-10');
  assert.deepEqual(r.body.byDay, [{ date: '2026-12-09', attentions: 1, total: 15 }, { date: '2026-12-10', attentions: 1, total: 15 }]);
  assert.equal(r.body.totalCash, 30);
});

test('TC-186 Mostrar la cantidad de atenciones pagadas por lavador', async (t) => {
  const { e, juan, luis, admin, client } = await setup(t);
  e.clock.set('2026-12-10 08:00');
  paidAt(e, juan, client, '2026-12-09 09:00');
  paidAt(e, juan, client, '2026-12-09 10:00', { pack: 'Completo', total: 30 });
  paidAt(e, juan, client, '2026-12-09 11:00', { vehicle: 'Camioneta', pack: 'Completo', total: 50 });
  paidAt(e, luis, client, '2026-12-09 12:00', { vehicle: 'SUV', total: 20 });
  e.db.run("UPDATE staff SET status = 'Inactivo' WHERE id = ?", luis.id);
  const { body } = await report(e, admin, '2026-12-09');
  const row = (w) => body.byWasher.find((x) => x.id === w.id);
  assert.deepEqual([row(juan).attentions, row(juan).sales, row(juan).commission], [3, 95, 12]);
  assert.deepEqual([row(luis).attentions, row(luis).sales, row(luis).commission], [1, 20, 2.4]);
});

test('TC-187 Respetar la hora de corte del reporte', async (t) => {
  const { e, juan, admin, client } = await setup(t);
  e.clock.set('2026-12-10 10:00');
  for (const [at, total] of [['2026-12-10 08:00', 30], ['2026-12-10 09:00', 40], ['2026-12-10 09:30', 20]]) {
    paidAt(e, juan, client, at, { total, pack: 'Completo' });
  }
  const first = (await report(e, admin, '2026-12-10')).body;
  assert.equal(first.cutoff, '2026-12-10 10:00');
  const sum = (o) => Object.values(o).reduce((a, b) => a + b, 0);
  assert.deepEqual([first.totalCash, sum(first.byPackage), first.byDay.reduce((a, d) => a + d.total, 0), first.byWasher.reduce((a, w) => a + w.sales, 0)], [90, 90, 90, 90]);
  e.clock.set('2026-12-10 10:00');
  await e.clock.advance(30_000);
  paidAt(e, juan, client, e.clock.now(), { total: 15 }); // pago de las 10:00:30
  assert.equal(first.totalCash, 90, 'el reporte ya generado no cambia');
  e.clock.set('2026-12-10 10:01');
  assert.equal((await report(e, admin, '2026-12-10')).body.totalCash, 105);
});

uiTest('TC-188 Deshabilitar "Generar" y mostrar "Reintente" si no hay respuesta en 15 s', async (t, browser) => {
  const { e, admin } = await setup(t);
  const page = await staffLogin(e, browser, admin);
  await page.click('[data-view=report]');
  await page.fill({ '#report-form [name=from]': '2026-12-01', '#report-form [name=to]': '2026-12-09' });
  await page.eval(`window.__reports = 0; const f = window.fetch;
    window.fetch = (u, o) => { if (String(u).includes('/report')) { window.__reports++; return new Promise(() => {}); } return f(u, o); };
    const b = document.querySelector('#report-form button'); b.click(); b.click(); true`);
  assert.equal(await page.eval("document.querySelector('#report-form button').disabled"), true);
  assert.equal(await page.eval('window.__reports'), 1, 'solo se envía 1 petición');
  await page.see('#message', 'Reintente', 20_000);
  assert.equal(await page.eval("document.querySelector('#report-form button').disabled"), false);
  assert.equal(await page.eval("document.querySelector('#report').children.length"), 0, 'ningún dato cambia');
});

test('TC-203 Rechazar fechas futuras en el reporte', async (t) => {
  const { e, juan, admin, client } = await setup(t);
  e.clock.set('2026-12-10 12:00');
  paidAt(e, juan, client, '2026-12-10 09:00');
  const today = await report(e, admin, '2026-12-10');
  assert.deepEqual([today.status, today.body.payments], [200, 1]);
  const future = await report(e, admin, '2026-12-10', '2026-12-11');
  assert.equal(future.status, 422);
  assert.equal(future.body.totalCash, undefined);
});

test('Informe vacío: "Sin ventas en el rango seleccionado" (complemento de TC-139 y TC-203)', async (t) => {
  const { e, admin } = await setup(t);
  e.clock.set('2026-12-10 08:00');
  const r = await report(e, admin, '2026-12-01', '2026-12-09');
  assert.deepEqual([r.status, r.body.message, r.body.totalCash], [200, 'Sin ventas en el rango seleccionado', 0]);
});

// ------------------------------------------------------------------ Correcciones del administrador

test('TC-193 Corregir la atención a un estado anterior con registro y aviso', async (t) => {
  const { e, juan, reception, admin, client } = await setup(t, { push: true });
  const r = await e.attend('En secado', { client, washer: juan, reception });
  const fix = await e.api('POST', `/api/staff/attentions/${r.id}/correct`, { user: admin, body: { status: 'En lavado', reason: 'Error del lavador' } });
  assert.deepEqual([fix.status, fix.body.status], [200, 'En lavado']);
  assert.equal(e.attention(r.id).status, 'En lavado');
  const log = (await e.api('GET', `/api/staff/attentions/${r.id}/corrections`, { user: admin })).body.corrections;
  assert.deepEqual([log.length, log[0].user_id, log[0].reason, log[0].from_status, log[0].to_status], [1, admin.id, 'Error del lavador', 'En secado', 'En lavado']);
  assert.ok(log[0].at);
  assert.equal(e.providers.push.at(-1).message, "Tu atención fue actualizada a 'En lavado'.");
});

test('TC-194 Notificar de nuevo al volver a "Listo para recoger" tras una corrección', async (t) => {
  const { e, juan, reception, admin, client } = await setup(t, { push: true });
  const r = await e.attend('Listo para recoger', { client, washer: juan, reception });
  const ready = () => e.providers.push.filter((m) => m.message.includes('listo para recoger')).length;
  assert.equal(ready(), 1);
  assert.equal((await e.api('POST', `/api/staff/attentions/${r.id}/correct`, { user: admin, body: { status: 'En secado', reason: 'Marcado antes de tiempo' } })).status, 200);
  assert.equal((await e.move(juan, r.id, 'Listo para recoger')).status, 200);
  assert.equal(ready(), 2);
  assert.equal(e.providers.push.filter((m) => m.message.startsWith('Tu atención fue actualizada')).length, 1);
});

test('TC-195 Rechazar la corrección de una atención "Cerrado" o hacia un estado posterior', async (t) => {
  const { e, juan, luis, reception, cashier, admin, client } = await setup(t);
  const closed = await e.attend('Listo para recoger', { client, washer: juan, reception });
  assert.equal((await e.pay(cashier, closed.id, 15)).status, 201);
  const washing = await e.attend('En lavado', { client: await e.client({ doc: '71234567' }), washer: luis, reception, hour: 11 });
  const body = (status) => ({ user: admin, body: { status, reason: 'Prueba' } });
  assert.equal((await e.api('POST', `/api/staff/attentions/${closed.id}/correct`, body('En secado'))).status, 409);
  assert.equal((await e.api('POST', `/api/staff/attentions/${washing.id}/correct`, body('Listo para recoger'))).status, 409);
  assert.deepEqual([e.attention(closed.id).status, e.attention(washing.id).status], ['Cerrado', 'En lavado']);
  assert.equal(e.count('corrections'), 0);
});

test('TC-196 Denegar la corrección a otros roles y exigir motivo', async (t) => {
  const { e, juan, reception, cashier, admin, client } = await setup(t);
  const r = await e.attend('En secado', { client, washer: juan, reception });
  for (const user of [cashier, juan]) {
    const res = await e.api('POST', `/api/staff/attentions/${r.id}/correct`, { user, body: { status: 'En lavado', reason: 'Prueba' } });
    assert.equal(res.status, 403, user.role);
  }
  const noReason = await e.api('POST', `/api/staff/attentions/${r.id}/correct`, { user: admin, body: { status: 'En lavado', reason: '' } });
  assert.equal(noReason.status, 422);
  assert.equal(e.attention(r.id).status, 'En secado');
});

test('TC-206 Elegir la reserva correcta cuando el cliente tiene dos a la misma hora', async (t) => {
  const { e, juan, luis, reception, client } = await setup(t);
  const r410 = await e.booked(client, juan, { hour: 10 });
  const r411 = await e.booked(client, luis, { hour: 10, vehicle: 'SUV', pack: 'Completo' });
  e.clock.set(day(9, 55));
  const found = (await e.api('GET', `/api/staff/reservations/search?doc=${client.doc}`, { user: reception })).body.reservations;
  assert.deepEqual(found.map((x) => [x.id, x.vehicle, x.package, x.washer]), [
    [r410.id, 'Sedán', 'Básico', 'Juan Quispe'], [r411.id, 'SUV', 'Completo', 'Luis Rojas']]);
  const scan = await e.api('POST', '/api/staff/scan', { user: reception, body: { reservationId: r411.id } });
  assert.equal((await e.intake(reception, scan.body)).status, 201);
  assert.equal(e.attention(r411.id).status, 'En espera');
  assert.equal(e.attention(r410.id), undefined);
  assert.equal(e.count('qr', `reservation_id = ${r410.id} AND status = 'vigente'`), 1);
});
