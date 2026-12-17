// HU-02: Gestión de reservas y control de capacidad
import { test } from 'node:test';
import { env, assert, DATE } from './helpers.js';
import { uiTest } from './ui.js';
import { clientLogin } from './browser.js';

async function setup(t, start) {
  const e = await env(t, start);
  const washers = await e.washers();
  const client = await e.client();
  return { e, ...washers, client };
}
const other = (e, n) => e.client({ doc: String(70000000 + n) });
const put = (e, client, id, body) => e.api('PUT', `/api/client/reservations/${id}`, { user: client, body });
const del = (e, client, id) => e.api('DELETE', `/api/client/reservations/${id}`, { user: client });
const get = (e, client, id) => e.api('GET', `/api/client/reservations/${id}`, { user: client });
const slot = async (e, client, hour, date = DATE) =>
  (await e.api('GET', `/api/client/slots?date=${date}`, { user: client })).body.slots.find((s) => s.hour === hour);
const statuses = (results) => results.map((r) => r.status).sort();

test('TC-016 Crear reserva y obtener QR', async (t) => {
  const { e, juan, client } = await setup(t);
  const r = await e.book(client, juan, { pack: 'Completo' });
  assert.equal(r.status, 201);
  assert.match(r.body.qr, /^CW-[0-9a-f]{24}-[0-9a-f]{16}$/);
  assert.equal(e.reservation(r.body.id).washer_id, juan.id);
  assert.equal(e.count('qr'), 1);
  assert.equal((await slot(e, client, 10)).remaining, 2);
});

test('TC-017 Rechazar tipo de vehículo no permitido', async (t) => {
  const { e, juan, client } = await setup(t);
  assert.equal((await e.book(client, juan, { vehicle: 'moto' })).status, 422);
  assert.equal(e.count('reservations') + e.count('qr'), 0);
});

test('TC-018 Ofrecer solo franjas dentro del horario', async (t) => {
  const { e, juan, client } = await setup(t);
  const offered = (await e.api('GET', `/api/client/slots?date=${DATE}`, { user: client })).body.slots.map((s) => s.label);
  assert.deepEqual(offered, ['09:00', '10:00', '11:00', '12:00', '15:00', '16:00', '17:00']);
  for (const hour of [8, 13, 14, 18]) assert.equal((await e.book(client, juan, { hour })).status, 422, `${hour}:00`);
});

test('TC-019 Aceptar la tercera reserva de una franja', async (t) => {
  const { e, juan, luis, pedro, client } = await setup(t);
  await e.booked(await other(e, 1), juan);
  await e.booked(await other(e, 2), pedro);
  assert.equal((await e.book(client, luis, { vehicle: 'SUV' })).status, 201);
  assert.equal((await slot(e, client, 10)).remaining, 0);
});

uiTest('TC-020 Rechazar la cuarta reserva de una franja', async (t, browser) => {
  const { e, juan, luis, pedro, client } = await setup(t);
  const mario = await e.staff('Lavador', { names: 'Mario', surnames: 'Torres' });
  for (const [i, washer] of [juan, luis, pedro].entries()) await e.booked(await other(e, i), washer);
  const r = await e.book(client, mario, { vehicle: 'SUV' });
  assert.equal(r.status, 409);
  assert.equal(r.body.code, 'SLOT_FULL');
  assert.equal(e.count('reservations'), 3);

  const page = await clientLogin(e, browser, client);
  await page.fill({ '#reservation-form [name=date]': DATE });
  await page.waitFor(`document.querySelector('#hour option[value="10"]')?.disabled`);
  await page.see('#hour option[value="10"]', 'sin cupo');
  await page.fill({ '#reservation-form [name=date]': '2026-12-16' });
  await page.waitFor(`document.querySelector('#hour option[value="10"]')?.disabled === false`);
});

test('TC-021 Rechazar la tercera reserva diaria del cliente', async (t) => {
  const { e, juan, client } = await setup(t);
  await e.booked(client, juan, { hour: 10 });
  await e.booked(client, juan, { hour: 11 });
  const r = await e.book(client, juan, { hour: 16 });
  assert.equal(r.status, 409);
  assert.equal(r.body.code, 'DAILY_LIMIT_REACHED');
});

test('TC-022 Permitir dos reservas en la misma hora', async (t) => {
  const { e, juan, luis, client } = await setup(t);
  const a = await e.booked(client, juan, { hour: 11 });
  const b = await e.booked(client, luis, { hour: 11, vehicle: 'Camioneta', pack: 'Completo' });
  assert.notEqual(a.qr, b.qr);
});

test('TC-023 Vender una sola vez el último cupo', async (t) => {
  const { e, juan, luis, pedro, client } = await setup(t);
  await e.booked(await other(e, 1), juan);
  await e.booked(await other(e, 2), luis);
  const results = await Promise.all([e.book(client, pedro), e.book(await other(e, 3), pedro)]);
  assert.deepEqual(statuses(results), [201, 409]);
  assert.match(results.find((r) => r.status === 409).body.code, /SLOT_FULL|WASHER_NOT_AVAILABLE/);
  assert.equal(e.count('reservations'), 3);
});

uiTest('TC-024 Impedir elegir un lavador ocupado', async (t, browser) => {
  const { e, juan, client } = await setup(t);
  await e.booked(await other(e, 1), juan);
  const r = await e.book(client, juan);
  assert.equal(r.status, 409);
  assert.equal(r.body.code, 'WASHER_NOT_AVAILABLE');
  const page = await clientLogin(e, browser, client);
  await page.fill({ '#reservation-form [name=date]': DATE });
  await page.waitFor(`!!document.querySelector('#hour option[value="10"]')`);
  await page.fill({ '#hour': 10 });
  await page.waitFor(`document.querySelector('#washer option[value="${juan.id}"]')?.disabled`);
});

test('TC-025 Exigir la selección de lavador', async (t) => {
  const { e, client } = await setup(t);
  const r = await e.book(client, undefined);
  assert.equal(r.status, 422);
  assert.equal(r.body.code, 'WASHER_REQUIRED');
  assert.equal(e.count('qr'), 0);
});

test('TC-026 Asignar un lavador una sola vez ante concurrencia', async (t) => {
  const { e, juan, client } = await setup(t);
  const results = await Promise.all([e.book(client, juan), e.book(await other(e, 1), juan)]);
  assert.deepEqual(statuses(results), [201, 409]);
  assert.equal(e.count('reservations', `washer_id = ${juan.id}`), 1);
});

test('TC-027 Modificar justo 2 horas antes', async (t) => {
  const { e, juan, client } = await setup(t);
  const r = await e.booked(client, juan, { hour: 15 });
  e.clock.set(`${DATE} 13:00`);
  assert.equal((await put(e, client, r.id, { package: 'Completo' })).status, 200);
  assert.equal(e.reservation(r.id).package, 'Completo');
});

test('TC-028 Rechazar modificación y cancelación tardías', async (t) => {
  const { e, juan, client } = await setup(t);
  const r = await e.booked(client, juan, { hour: 15 });
  e.clock.set(`${DATE} 13:01`);
  assert.equal((await put(e, client, r.id, { package: 'Completo' })).status, 422);
  assert.equal((await del(e, client, r.id)).status, 422);
  const now = (await get(e, client, r.id)).body;
  assert.equal(now.package, 'Básico');
  assert.equal(now.qr, r.qr);
});

test('TC-029 Invalidar el QR anterior al modificar', async (t) => {
  const { e, juan, client } = await setup(t, `${DATE} 07:00`);
  const reception = await e.staff('Recepcionista');
  const r = await e.booked(client, juan);
  const changed = await put(e, client, r.id, { hour: 16 });
  assert.equal(changed.status, 200);
  assert.notEqual(changed.body.qr, r.qr);
  e.clock.set(`${DATE} 10:00`);
  const old = await e.scan(reception, r.qr);
  assert.equal(old.status, 422);
  assert.equal(old.body.code, 'QR_REVOKED');
  assert.equal(old.body.message, 'QR no disponible');
  assert.equal(e.count('attentions'), 0);
  e.clock.set(`${DATE} 16:00`);
  assert.equal((await e.scan(reception, changed.body.qr)).status, 200);
});

test('TC-030 Invalidar el QR al cancelar', async (t) => {
  const { e, juan, luis, pedro, client } = await setup(t, `${DATE} 07:00`);
  const reception = await e.staff('Recepcionista');
  const r = await e.booked(client, juan);
  await e.booked(await other(e, 1), luis);
  await e.booked(await other(e, 2), pedro);
  assert.equal((await del(e, client, r.id)).status, 200);
  assert.equal(e.count('qr', `reservation_id = ${r.id}`), 1, 'no se genera un QR nuevo');
  assert.equal((await e.book(await other(e, 3), juan)).status, 201);
  e.clock.set(`${DATE} 10:00`);
  const scan = await e.scan(reception, r.qr);
  assert.equal(scan.status, 422);
  assert.equal(scan.body.code, 'QR_REVOKED');
  assert.equal(scan.body.message, 'QR no disponible');
});

test('TC-031 Marcar inasistencia después de 10 minutos', async (t) => {
  const { e, juan, client } = await setup(t);
  const r = await e.booked(client, juan);
  e.clock.set(`${DATE} 10:11`);
  assert.equal((await get(e, client, r.id)).body.status, 'No asistió');
  assert.equal(e.count('reservations', "date = '2026-12-15' AND hour = 10 AND status <> 'cancelada'"), 1);
  assert.equal((await e.book(await other(e, 1), juan)).status, 422);
  assert.equal(e.count('reservations'), 1);
});

test('TC-033 Impedir consultar reservas de otro cliente', async (t) => {
  const { e, juan, client } = await setup(t);
  const theirs = await e.booked(await other(e, 1), juan);
  const r = await get(e, client, theirs.id);
  assert.equal(r.status, 404);
  assert.ok(!JSON.stringify(r.body).includes(theirs.qr));
});

test('TC-034 Exigir sesión para reservar', async (t) => {
  const { e, juan } = await setup(t);
  assert.equal((await e.book(undefined, juan)).status, 401);
  assert.equal(e.count('reservations'), 0);
});

test('TC-098 Respetar el límite diario ante reservas simultáneas', async (t) => {
  const { e, juan, luis, client } = await setup(t);
  await e.booked(client, juan, { hour: 10 });
  const second = await e.api('POST', '/api/client/login', { body: { docType: 'DNI', docNumber: client.doc, password: client.password } });
  const results = await Promise.all([
    e.book(client, juan, { hour: 16 }),
    e.book({ token: second.body.token }, luis, { hour: 17 }),
  ]);
  assert.deepEqual(statuses(results), [201, 409]);
  assert.equal(results.find((r) => r.status === 409).body.code, 'DAILY_LIMIT_REACHED');
  assert.equal(e.count('reservations'), 2);
});

test('TC-099 Crear una sola reserva ante doble toque o reintento', async (t) => {
  const { e, juan, client } = await setup(t);
  const send = () => e.book(client, juan, { key: 'res-1' });
  const [a, b] = await Promise.all([send(), send()]);
  const c = await send();
  assert.equal(a.status, 201);
  assert.deepEqual(b, a);
  assert.deepEqual(c, a);
  assert.equal(e.count('reservations'), 1);
  assert.equal(e.count('qr'), 1);
});

test('TC-103 Cancelar justo 2 horas antes', async (t) => {
  const { e, juan, client } = await setup(t);
  const reception = await e.staff('Recepcionista');
  const r = await e.booked(client, juan, { hour: 15 });
  e.clock.set(`${DATE} 13:00`);
  assert.equal((await del(e, client, r.id)).status, 200);
  e.clock.set(`${DATE} 15:00`);
  assert.equal((await e.scan(reception, r.qr)).body.message, 'QR no disponible');
  assert.equal(e.count('attentions'), 0);
});

uiTest('TC-110 Consultar las reservas propias', async (t, browser) => {
  const { e, juan, luis, client } = await setup(t);
  const mine = [await e.booked(client, juan, { hour: 10 }), await e.booked(client, juan, { hour: 11 })];
  await e.booked(await other(e, 1), luis);
  const list = (await e.api('GET', '/api/client/reservations', { user: client })).body.reservations;
  assert.deepEqual(list.map((r) => r.id).sort(), mine.map((r) => r.id).sort());
  for (const r of list) for (const field of ['date', 'hour', 'vehicle', 'package', 'washer', 'qr']) assert.ok(r[field], field);
  const page = await clientLogin(e, browser, client);
  await page.waitFor("document.querySelectorAll('#reservations li svg').length === 2");
});

test('TC-114 Impedir modificar o cancelar la reserva de otro cliente', async (t) => {
  const { e, juan, client } = await setup(t, `${DATE} 07:00`);
  const owner = await other(e, 1);
  const theirs = await e.booked(owner, juan);
  assert.equal((await put(e, client, theirs.id, { package: 'Completo' })).status, 404);
  assert.equal((await del(e, client, theirs.id)).status, 404);
  const now = (await get(e, owner, theirs.id)).body;
  assert.deepEqual([now.package, now.status, now.qr], ['Básico', 'Reservada', theirs.qr]);
});

test('TC-115 Rechazar modificación a franja llena o lavador ocupado', async (t) => {
  const { e, juan, luis, pedro, client } = await setup(t, `${DATE} 07:00`);
  const r = await e.booked(client, juan);
  for (const [i, washer] of [juan, luis, pedro].entries()) await e.booked(await other(e, i), washer, { hour: 11 });
  await e.booked(await other(e, 9), juan, { hour: 12 });
  assert.equal((await put(e, client, r.id, { hour: 11 })).body.code, 'SLOT_FULL');
  const busy = await put(e, client, r.id, { hour: 12, washerId: juan.id });
  assert.deepEqual([busy.status, busy.body.code], [409, 'WASHER_NOT_AVAILABLE']);
  const now = (await get(e, client, r.id)).body;
  assert.deepEqual([now.hour, now.qr], [10, r.qr]);
});

test('TC-116 Rechazar mover una reserva a una fecha con el límite diario', async (t) => {
  const { e, juan, client } = await setup(t);
  const r = await e.booked(client, juan);
  await e.booked(client, juan, { date: '2026-12-16', hour: 10 });
  await e.booked(client, juan, { date: '2026-12-16', hour: 11 });
  const moved = await put(e, client, r.id, { date: '2026-12-16', hour: 16 });
  assert.deepEqual([moved.status, moved.body.code], [409, 'DAILY_LIMIT_REACHED']);
  assert.equal(e.count('reservations', "date = '2026-12-16'"), 2);
  const now = (await get(e, client, r.id)).body;
  assert.deepEqual([now.date, now.qr], [DATE, r.qr]);
});

uiTest('TC-118 No ofrecer un lavador inactivo', async (t, browser) => {
  const e = await env(t);
  const juan = await e.staff('Lavador', { names: 'Juan', surnames: 'Quispe', status: 'Inactivo' });
  await e.staff('Lavador', { names: 'Luis', surnames: 'Rojas' });
  const client = await e.client();
  const r = await e.book(client, juan);
  assert.deepEqual([r.status, r.body.code], [409, 'WASHER_NOT_AVAILABLE']);
  assert.equal(e.count('reservations'), 0);
  const page = await clientLogin(e, browser, client);
  await page.see('#washer', 'Luis Rojas');
  assert.ok(!(await page.text('#washer')).includes('Juan Quispe'));
});
