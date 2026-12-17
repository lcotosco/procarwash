// HU-07: Reporte de ingresos diarios y comisiones
import { test } from 'node:test';
import { performance } from 'node:perf_hooks';
import { env, assert } from './helpers.js';
import { uiTest } from './ui.js';
import { staffLogin } from './browser.js';

async function setup(t, start = '2026-12-10 08:00') {
  const e = await env(t, start);
  const admin = await e.staff('Administrador');
  const washers = await e.washers();
  const client = await e.client();
  const report = (from, to = from, user = admin) => e.api('GET', `/api/staff/report?from=${from}&to=${to}`, { user });
  return { e, admin, ...washers, client, report };
}
const sedanFull = { vehicle: 'Sedán', pack: 'Completo', total: 30, commission: 3 };
const washer = (body, id) => body.byWasher.find((w) => w.id === id);

uiTest('TC-073 Denegar el reporte a otros roles', async (t, browser) => {
  const { e, juan, report } = await setup(t);
  for (const user of [await e.staff('Cajero'), juan, await e.staff('Recepcionista')]) {
    const res = await report('2026-12-09', '2026-12-09', user);
    assert.equal(res.status, 403, user.role);
    assert.equal(res.body.totalCash, undefined);
    const page = await staffLogin(e, browser, user);
    assert.ok(!(await page.text('#menu')).includes('Reporte'));
  }
});

test('TC-074 Consultar un solo día', async (t) => {
  const { e, juan, client, report } = await setup(t);
  e.payment(client, juan, { date: '2026-12-09', ...sedanFull });
  e.payment(client, juan, { date: '2026-12-08', ...sedanFull });
  const r = await report('2026-12-09');
  assert.equal(r.status, 200);
  assert.deepEqual([r.body.payments, r.body.totalCash], [1, 30]);
});

test('TC-075 Rechazar inicio mayor que fin', async (t) => {
  const { report } = await setup(t);
  const r = await report('2026-12-10', '2026-12-09');
  assert.equal(r.status, 422);
  assert.equal(r.body.byDay, undefined);
});

test('TC-076 Mostrar un rango sin ventas', async (t) => {
  const { report } = await setup(t);
  const r = await report('2026-12-01');
  assert.equal(r.status, 200);
  assert.deepEqual([r.body.totalCash, r.body.totalCommission, r.body.byPackage], [0, 0, { 'Básico': 0, 'Completo': 0 }]);
});

test('TC-077 Calcular las comisiones por tipo de vehículo', async (t) => {
  // Las comisiones las calcula el cobro real, no se insertan a mano.
  const { e, admin, juan, client, report } = await setup(t, '2026-12-09 05:00');
  const reception = await e.staff('Recepcionista');
  const cases = [
    ['Sedán', 'Básico', 15, 1.5], ['Sedán', 'Completo', 30, 3], ['SUV', 'Básico', 20, 2.4],
    ['SUV', 'Completo', 40, 4.8], ['Camioneta', 'Básico', 25, 3.75], ['Camioneta', 'Completo', 50, 7.5],
  ];
  const hours = [9, 10, 11, 12, 15, 16];
  for (const [i, [vehicle, pack, total, commission]] of cases.entries()) {
    const owner = i < 2 ? client : await e.client({ doc: String(70000000 + i) });
    const r = await e.attend('Listo para recoger', { client: owner, washer: juan, reception, date: '2026-12-09', hour: hours[i], vehicle, pack });
    assert.equal((await e.pay(admin, r.id, total)).status, 201);
    assert.equal(e.db.get('SELECT commission FROM payments WHERE reservation_id = ?', r.id).commission, commission * 100);
  }
  const r = await report('2026-12-09');
  assert.equal(washer(r.body, juan.id).commission, 22.95);
  assert.equal(r.body.totalCommission, 22.95);
});

test('TC-078 Excluir atenciones no pagadas', async (t) => {
  const { e, juan, luis, client, report } = await setup(t, '2026-12-09 05:00');
  const reception = await e.staff('Recepcionista');
  e.payment(client, juan, { date: '2026-12-09', hour: 9, ...sedanFull });
  await e.attend('Listo para recoger', { client, washer: luis, reception, date: '2026-12-09', hour: 12, vehicle: 'Camioneta', pack: 'Completo' });
  e.clock.set('2026-12-09 23:00'); // al cierre del día, con los pagos ya registrados
  const r = await report('2026-12-09');
  assert.deepEqual([r.body.totalCash, r.body.totalCommission], [30, 3]);
});

test('TC-079 Cuadrar los totales por todas las vistas', async (t) => {
  const { e, juan, luis, client, report } = await setup(t, '2026-12-10 08:00');
  e.payment(client, juan, { date: '2026-12-08', ...sedanFull });
  e.payment(client, luis, { date: '2026-12-09', vehicle: 'Camioneta', pack: 'Básico', total: 25, commission: 3.75 });
  e.db.run("UPDATE staff SET status = 'Inactivo' WHERE id = ?", luis.id);
  const { body } = await report('2026-12-08', '2026-12-09');
  assert.equal(body.totalCash, 55);
  assert.deepEqual(body.byPackage, { 'Básico': 25, 'Completo': 30 });
  assert.deepEqual(body.byDay, [{ date: '2026-12-08', attentions: 1, total: 30 }, { date: '2026-12-09', attentions: 1, total: 25 }]);
  assert.deepEqual([washer(body, juan.id).sales, washer(body, juan.id).commission], [30, 3]);
  assert.deepEqual([washer(body, luis.id).sales, washer(body, luis.id).commission, washer(body, luis.id).status], [25, 3.75, 'Inactivo']);
  assert.equal(body.totalCommission, 6.75);
  assert.equal(body.cutoff, '2026-12-10 08:00');
});

test('TC-080 Generar el reporte dentro del SLA', async (t) => {
  const { e, juan, luis, pedro, client, report } = await setup(t, '2026-12-10 08:00');
  const washers = [juan, luis, pedro];
  e.db.tx(() => {
    for (let i = 0; i < 650; i++) {
      // 31 días (09/11 al 09/12), 21 pagos por día, 3 lavadores en 7 franjas.
      const date = new Date(Date.UTC(2026, 10, 9 + (i % 31))).toISOString().slice(0, 10);
      const n = Math.floor(i / 31);
      e.payment(client, washers[n % 3], { date, hour: [9, 10, 11, 12, 15, 16, 17][Math.floor(n / 3)], ...sedanFull });
    }
  });
  const times = [];
  for (let i = 0; i < 1000; i++) {
    const start = performance.now();
    const r = await report('2026-11-09', '2026-12-09');
    times.push(performance.now() - start);
    if (i === 0) assert.equal(r.body.payments, 650);
  }
  const p99 = times.sort((a, b) => a - b)[989];
  t.diagnostic(`p99 local de 1000 generaciones: ${p99.toFixed(1)} ms`);
  assert.ok(p99 < 5000);
});

test('TC-101 Asignar la comisión al lavador tras una reasignación', async (t) => {
  const { e, admin, juan, luis, client, report } = await setup(t, '2026-12-15 07:00');
  const reception = await e.staff('Recepcionista');
  const r = await e.booked(client, juan, { vehicle: 'Camioneta', pack: 'Completo' });
  assert.equal((await e.api('POST', `/api/staff/users/${juan.id}/deactivate`, { user: admin })).status, 200);
  assert.equal(e.reservation(r.id).washer_id, luis.id);
  e.clock.set('2026-12-15 10:00');
  const scan = await e.scan(reception, r.qr);
  await e.intake(reception, scan.body);
  for (const status of ['En lavado', 'En secado', 'Listo para recoger']) await e.move(luis, r.id, status);
  assert.equal((await e.pay(admin, r.id, 50)).status, 201);
  const { body } = await report('2026-12-15');
  assert.equal(washer(body, luis.id).commission, 7.5);
  assert.equal(washer(body, juan.id).commission, 0);
});
