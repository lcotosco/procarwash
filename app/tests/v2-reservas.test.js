// HU-02 a HU-05, segunda versión: anticipación, QR firmado, avisos sin entregar, búsqueda manual y versiones.
import { test } from 'node:test';
import { performance } from 'node:perf_hooks';
import { env, assert, DATE } from './helpers.js';
import { uiTest } from './ui.js';
import { clientLogin, staffLogin } from './browser.js';
import { slotStart } from '../src/clock.js';

const day = (hour, minute = 0) => `${DATE} ${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
const percentile = (times, p) => [...times].sort((a, b) => a - b)[Math.ceil(times.length * p) - 1];
const search = (e, user, doc) => e.api('GET', `/api/staff/reservations/search?doc=${doc}`, { user });
const scanById = (e, user, reservationId) => e.api('POST', '/api/staff/scan', { user, body: { reservationId } });

async function setup(t, start) {
  const e = await env(t, start);
  const washers = await e.washers();
  const reception = await e.staff('Recepcionista', { doc: '40112277' });
  const client = await e.client();
  return { e, ...washers, reception, client };
}

// ------------------------------------------------------------------ HU-02

test('TC-128 Exigir 3 horas de anticipación para reservar', async (t) => {
  const { e, juan, luis, client } = await setup(t, day(12));
  const other = await e.client({ doc: '71234567' });
  const exact = await e.book(client, juan, { hour: 15 });
  assert.equal(exact.status, 201);
  e.clock.set(day(12, 1));
  const late = await e.book(other, luis, { hour: 15 });
  assert.equal(late.status, 422);
  assert.equal(e.count('qr'), 1, 'no se genera un segundo QR');
});

test('TC-129 Ofrecer otra franja si no hay lavador libre', async (t) => {
  const e = await env(t);
  const juan = await e.staff('Lavador', { doc: '40112233', names: 'Juan', surnames: 'Quispe' });
  const ana = await e.client();
  const other = await e.client({ doc: '71234567' });
  await e.booked(ana, juan, { hour: 10 });
  const slots = (await e.api('GET', `/api/client/slots?date=${DATE}`, { user: other })).body.slots;
  const slot = slots.find((s) => s.hour === 10);
  assert.equal(slot.washers.filter((w) => w.available).length, 0, 'sin lavadores seleccionables');
  assert.equal(slot.remaining, 0);
  const r = await e.book(other, juan, { hour: 10 });
  assert.deepEqual([r.status, r.body.code], [409, 'NO_WASHER_AVAILABLE']);
  assert.match(r.body.message, /otra franja/i);
  assert.equal(e.count('qr'), 1);
});

test('TC-130 Mostrar "No asistió" al cliente', async (t) => {
  const { e, juan, client } = await setup(t);
  const r = await e.booked(client, juan, { hour: 10 });
  e.clock.set(day(10, 11));
  const list = (await e.api('GET', '/api/client/reservations', { user: client })).body.reservations;
  assert.equal(list.find((x) => x.id === r.id).status, 'No asistió');
  assert.equal(e.reservation(r.id).status, 'no_asistio');
  const slot = (await e.api('GET', `/api/client/slots?date=${DATE}`, { user: client })).body.slots.find((s) => s.hour === 10);
  assert.equal(slot.remaining, 0, 'el cupo no se vuelve a ofrecer');
});

test('TC-155 Limitar la franja a los lavadores activos libres', async (t) => {
  const e = await env(t);
  const juan = await e.staff('Lavador', { doc: '40112233' });
  const luis = await e.staff('Lavador', { doc: '40112234' });
  const clients = [await e.client(), await e.client({ doc: '71234567' }), await e.client({ doc: '71234568' })];
  assert.equal((await e.book(clients[0], juan, { hour: 10 })).status, 201);
  assert.equal((await e.book(clients[1], luis, { hour: 10 })).status, 201);
  const third = await e.book(clients[2], juan, { hour: 10 });
  assert.deepEqual([third.status, third.body.code], [409, 'NO_WASHER_AVAILABLE']);
  assert.equal(e.count('reservations'), 2);
  assert.equal(e.count('qr'), 2);
});

test('TC-157 Rechazar un QR alterado', async (t) => {
  const { e, juan, reception, client } = await setup(t);
  const r = await e.booked(client, juan);
  e.clock.set(day(9, 55));
  const tampered = r.qr.slice(0, -1) + (r.qr.endsWith('0') ? '1' : '0');
  const bad = await e.scan(reception, tampered);
  assert.deepEqual([bad.status, bad.body.message], [422, 'QR no disponible']);
  assert.equal(e.count('attentions'), 0);
  assert.equal((await e.scan(reception, r.qr)).status, 200);
});

test('TC-158 Identificar cada QR con su reserva', async (t) => {
  const { e, juan, luis, reception, client } = await setup(t);
  const r1 = await e.booked(client, juan, { hour: 11 });
  const r2 = await e.booked(client, luis, { hour: 11, vehicle: 'Camioneta', pack: 'Completo' });
  e.clock.set(day(10, 55));
  const list = (await e.api('GET', '/api/client/reservations', { user: client })).body.reservations;
  const shown = Object.fromEntries(list.map((x) => [x.id, [x.hour, x.vehicle, x.package, x.qr]]));
  assert.deepEqual(shown[r1.id], [11, 'Sedán', 'Básico', r1.qr]);
  assert.deepEqual(shown[r2.id], [11, 'Camioneta', 'Completo', r2.qr]);
  const scan = await e.scan(reception, r2.qr);
  assert.deepEqual([scan.body.id, scan.body.vehicle, scan.body.package], [r2.id, 'Camioneta', 'Completo']);
  assert.equal((await e.scan(reception, r1.qr)).status, 200, 'Q1 sigue disponible');
});

test('TC-159 Conservar la reserva original y su QR si se rechaza la modificación', async (t) => {
  const { e, juan, luis, pedro, reception, client } = await setup(t);
  const extra = await e.staff('Lavador', { doc: '40112236' });
  const r1 = await e.booked(client, juan, { hour: 10 });
  for (const [i, washer] of [luis, pedro, extra].entries()) {
    await e.booked(await e.client({ doc: String(71000000 + i) }), washer, { hour: 16 });
  }
  const qrs = e.count('qr');
  const r = await e.api('PUT', `/api/client/reservations/${r1.id}`, { user: client, body: { hour: 16 } });
  assert.deepEqual([r.status, r.body.code], [409, 'SLOT_FULL']);
  assert.equal(e.reservation(r1.id).hour, 10);
  assert.equal(e.count('qr'), qrs, 'no se generó ningún QR nuevo');
  assert.equal(e.count('qr', `reservation_id = ${r1.id} AND status = 'vigente'`), 1);
  e.clock.set(day(9, 55));
  assert.equal((await e.scan(reception, r1.qr)).status, 200);
});

test('TC-160 Excluir las reservas canceladas del máximo diario', async (t) => {
  const { e, juan, luis, client } = await setup(t);
  await e.booked(client, juan, { hour: 10 });
  const second = await e.booked(client, luis, { hour: 11 });
  const before = (await e.api('GET', `/api/client/slots?date=${DATE}`, { user: client })).body.slots.find((s) => s.hour === 11).remaining;
  assert.equal((await e.api('DELETE', `/api/client/reservations/${second.id}`, { user: client })).status, 200);
  const after = (await e.api('GET', `/api/client/slots?date=${DATE}`, { user: client })).body.slots.find((s) => s.hour === 11).remaining;
  assert.equal(after, before + 1);
  assert.equal((await e.book(client, juan, { hour: 16 })).status, 201);
  assert.equal(e.count('reservations', `client_id = ${client.id} AND status = 'reservada'`), 2);
});

test('TC-161 Revertir "No asistió" y permitir escanear 10 minutos', async (t) => {
  const { e, juan, luis, reception, client: ana } = await setup(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const other = await e.client({ doc: '71234567' });
  const r300 = await e.booked(ana, juan);
  const r301 = await e.booked(other, luis);
  e.clock.set(day(10, 12));
  for (const r of [r300, r301]) {
    assert.equal((await e.api('POST', `/api/staff/reservations/${r.id}/revert-no-show`, { user: admin })).status, 200);
  }
  e.clock.set(day(10, 22));
  const scan = await e.scan(reception, r300.qr);
  assert.equal(scan.status, 200);
  assert.equal((await e.intake(reception, scan.body)).status, 201);
  assert.equal(e.attention(r300.id).status, 'En espera');
  e.clock.set(day(10, 23));
  const late = await e.scan(reception, r301.qr);
  assert.deepEqual([late.status, late.body.message], [422, 'QR fuera del horario de atención']);
});

test('TC-162 Impedir revertir una atención "Cerrado"', async (t) => {
  const { e, juan, reception, client } = await setup(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const cashier = await e.staff('Cajero');
  const r = await e.attend('Listo para recoger', { client, washer: juan, reception });
  assert.equal((await e.pay(cashier, r.id, 15)).status, 201);
  const revert = await e.api('POST', `/api/staff/reservations/${r.id}/revert-no-show`, { user: admin });
  assert.equal(revert.status, 409);
  assert.equal(e.attention(r.id).status, 'Cerrado');
  assert.equal(e.count('corrections'), 0);
});

test('TC-163 Denegar la reversión de "No asistió" a otros roles', async (t) => {
  const { e, juan, reception, client } = await setup(t);
  const r = await e.booked(client, juan);
  e.clock.set(day(10, 12));
  for (const user of [reception, await e.staff('Cajero'), juan]) {
    assert.equal((await e.api('POST', `/api/staff/reservations/${r.id}/revert-no-show`, { user })).status, 403, user.role);
  }
  assert.equal(e.reservation(r.id).status, 'no_asistio');
});

test('TC-209 Rechazar la reversión de "No asistió" hecha por un rol distinto del administrador', async (t) => {
  const { e, juan, reception, client } = await setup(t);
  const cashier = await e.staff('Cajero');
  const r = await e.booked(client, juan);
  e.clock.set(day(10, 12));
  for (const user of [reception, cashier]) {
    assert.equal((await e.api('POST', `/api/staff/reservations/${r.id}/revert-no-show`, { user })).status, 403);
  }
  assert.equal(e.reservation(r.id).status, 'no_asistio');
  e.clock.set(day(10, 13));
  const scan = await e.scan(reception, r.qr);
  assert.deepEqual([scan.status, scan.body.message], [422, 'QR no disponible']);
});

test('TC-164 Cumplir p95 menor o igual a 3 s al crear y modificar reservas', async (t) => {
  const e = await env(t);
  const { juan, luis, pedro } = await e.washers();
  const washers = [juan, luis, pedro];
  const hours = [9, 10, 11, 12, 15, 16, 17];
  const created = [];
  const creations = [];
  for (let i = 0; i < 100; i++) {
    const slot = Math.floor(i / 3);
    const date = `2026-12-${15 + Math.floor(slot / 7)}`;
    const client = await e.client({ doc: String(72000000 + i), login: true });
    const start = performance.now();
    const r = await e.book(client, washers[i % 3], { date, hour: hours[slot % 7] });
    creations.push(performance.now() - start);
    assert.equal(r.status, 201, JSON.stringify(r.body));
    created.push([client, r.body.id]);
  }
  const changes = [];
  for (const [client, id] of created) {
    const start = performance.now();
    const r = await e.api('PUT', `/api/client/reservations/${id}`, { user: client, body: { package: 'Completo' } });
    changes.push(performance.now() - start);
    assert.equal(r.status, 200, JSON.stringify(r.body));
  }
  t.diagnostic(`p95 creación ${percentile(creations, 0.95).toFixed(0)} ms, modificación ${percentile(changes, 0.95).toFixed(0)} ms (proveedores simulados)`);
  assert.ok(percentile(creations, 0.95) <= 3000);
  assert.ok(percentile(changes, 0.95) <= 3000);
});

uiTest('TC-131 Mostrar la última hora de actualización sin conexión', async (t, browser) => {
  const { e, juan, reception, client } = await setup(t);
  await e.attend('En lavado', { client, washer: juan, reception });
  e.clock.set(day(10, 20));
  const page = await clientLogin(e, browser, client);
  await page.see('#reservations .status', 'En lavado');
  await page.see('#updated', 'Actualizado a las');
  await e.offline();
  await page.see('#updated', 'Sin conexión. Último estado actualizado a las', 8000);
  await page.see('#reservations .status', 'En lavado');
  await e.online();
  await page.waitFor("document.querySelector('#updated').textContent.startsWith('Actualizado a las')", 10000);
});

uiTest('TC-166 Resincronizar el estado al reconectar la app', async (t, browser) => {
  const { e, juan, reception, client } = await setup(t);
  const r = await e.attend('En lavado', { client, washer: juan, reception });
  e.clock.set(day(10, 20));
  const page = await clientLogin(e, browser, client);
  await page.see('#reservations .status', 'En lavado');
  await e.offline();
  await page.see('#updated', 'Sin conexión', 8000);
  // Mientras la app no tiene red, la atención avanza a "En secado" (10:25).
  e.clock.set(day(10, 25));
  e.db.run("UPDATE attentions SET status = 'En secado', version = version + 1 WHERE reservation_id = ?", r.id);
  e.db.run("INSERT INTO history (reservation_id, status, at) VALUES (?, 'En secado', ?)", r.id, e.clock.now());
  await page.see('#reservations .status', 'En lavado');
  e.clock.set(day(10, 30));
  await e.online();
  await page.see('#reservations .status', 'En secado', 10000);
  await page.see('#updated', 'Actualizado a las');
});

// ------------------------------------------------------------------ HU-03

test('TC-132 Reintentar el SMS hasta 2 veces si el proveedor falla', async (t) => {
  const { e, juan, reception, client } = await setup(t);
  const r = await e.attend('En secado', { client, washer: juan, reception });
  e.providers.smsConfig.failures = 2;
  assert.equal((await e.move(juan, r.id, 'Listo para recoger')).status, 200);
  assert.equal(e.providers.sms.length, 1);
  assert.equal(e.providers.push.length, 0);
  assert.equal(e.attention(r.id).notice, null);
});

test('TC-167 Dejar el aviso en AVISO_NO_ENTREGADO si fallan los 3 envíos de SMS', async (t) => {
  const { e, juan, reception, client } = await setup(t);
  const r = await e.attend('En secado', { client, washer: juan, reception });
  e.providers.smsConfig.failures = 3;
  assert.equal((await e.move(juan, r.id, 'Listo para recoger')).status, 200);
  assert.equal(e.providers.smsConfig.failures, 0, '3 envíos fallidos: 1 + 2 reintentos');
  assert.equal(e.providers.sms.length, 0);
  assert.equal(e.attention(r.id).notice, 'AVISO_NO_ENTREGADO');
  assert.equal(e.attention(r.id).status, 'Listo para recoger');
  const mine = (await e.api('GET', '/api/client/reservations', { user: client })).body.reservations.find((x) => x.id === r.id);
  assert.deepEqual([mine.status, mine.notice], ['Listo para recoger', 'AVISO_NO_ENTREGADO']);
  assert.ok(mine.updatedAt);
});

async function unnotified(t) {
  const s = await setup(t);
  const second = await e2(s);
  s.first = await s.e.attend('En secado', { client: s.client, washer: s.juan, reception: s.reception, hour: 10, intake: { plate: 'ABC-123' } });
  s.second = second;
  s.cashier = await s.e.staff('Cajero');
  s.e.providers.smsConfig.failures = 3;
  await s.e.move(s.juan, s.first.id, 'Listo para recoger');
  await s.e.move(s.luis, s.second.id, 'Listo para recoger');
  return s;
}
async function e2(s) {
  const other = await s.e.client({ doc: '71234567' });
  return s.e.attend('En secado', { client: other, washer: s.luis, reception: s.reception, hour: 11, intake: { plate: 'XYZ-789' } });
}

uiTest('TC-168 Marcar en caja "⚠ Cliente sin notificar"', async (t, browser) => {
  const s = await unnotified(t);
  const page = await staffLogin(s.e, browser, s.cashier);
  await page.waitFor("document.querySelectorAll('#cashier li').length === 2");
  const rows = await page.eval(`[...document.querySelectorAll('#cashier li')].map((li) => [li.querySelector('.plate').textContent, li.textContent.includes('⚠ Cliente sin notificar')])`);
  assert.deepEqual(Object.fromEntries(rows), { 'ABC-123': true, 'XYZ-789': false });
});

test('TC-169 Quitar la marca al cobrar', async (t) => {
  const s = await unnotified(t);
  const before = (await s.e.api('GET', '/api/staff/cashier', { user: s.cashier })).body.attentions;
  assert.equal(before.find((a) => a.id === s.first.id).unnotified, true);
  assert.equal((await s.e.pay(s.cashier, s.first.id, 15)).status, 201);
  assert.equal(s.e.attention(s.first.id).status, 'Cerrado');
  assert.equal(s.e.attention(s.first.id).notice, null);
  const after = (await s.e.api('GET', '/api/staff/cashier', { user: s.cashier })).body.attentions;
  assert.equal(after.some((a) => a.id === s.first.id), false);
});

uiTest('TC-170 Quitar la marca cuando el cajero confirma que avisó al cliente', async (t, browser) => {
  const s = await unnotified(t);
  const page = await staffLogin(s.e, browser, s.cashier);
  await page.waitFor("document.querySelectorAll('#cashier .notified').length === 1");
  await page.eval("document.querySelector('#cashier li .notified').click()");
  await page.waitFor("document.querySelectorAll('#cashier .notified').length === 0");
  assert.equal(s.e.attention(s.first.id).status, 'Listo para recoger');
  assert.equal(s.e.attention(s.first.id).notice, 'AVISO_CONFIRMADO');
  assert.equal(s.e.count('payments'), 0, 'el cobro sigue pendiente');
});

test('TC-171 Medir el SLA del push solo con la tablet sincronizada', async (t) => {
  const e = await env(t);
  const { juan } = await e.washers();
  const reception = await e.staff('Recepcionista');
  const client = await e.client({ push: true });
  const r = await e.attend('En secado', { client, washer: juan, reception });
  // La tablet sin red guarda el cambio en su cola: el servidor no sabe nada ni envía avisos.
  await e.clock.advance(5 * 60_000);
  assert.equal(e.providers.push.length, 0);
  const confirmedAt = e.clock.now(); // la red vuelve y el servidor confirma el cambio
  assert.equal((await e.move(juan, r.id, 'Listo para recoger')).status, 200);
  await e.clock.advance(1000);
  assert.equal(e.providers.push.length, 1);
  assert.ok(e.providers.push[0].at - confirmedAt <= 5000);
});

test('TC-165 Mostrar cada cambio de estado en la app en 5 s o menos', async (t) => {
  const e = await env(t);
  const washer = await e.staff('Lavador');
  const client = await e.client();
  const ids = [];
  e.db.tx(() => {
    for (let i = 0; i < 1000; i++) {
      const date = new Date(Date.UTC(2027, 0, 1 + i)).toISOString().slice(0, 10);
      const { lastInsertRowid } = e.db.run(
        "INSERT INTO reservations (client_id, washer_id, date, hour, starts_at, vehicle, package, status) VALUES (?,?,?,10,?,'SUV','Básico','atendida')",
        client.id, washer.id, date, slotStart(date, 10));
      e.db.run("INSERT INTO attentions (reservation_id, status) VALUES (?, 'En espera')", lastInsertRowid);
      ids.push(Number(lastInsertRowid));
    }
  });
  const times = [];
  for (const id of ids) {
    const start = performance.now();
    assert.equal((await e.move(washer, id, 'En lavado')).status, 200);
    times.push(performance.now() - start);
  }
  t.diagnostic(`p99 local ${percentile(times, 0.99).toFixed(1)} ms (el evento en tiempo real se emite en la misma transacción)`);
  assert.ok(percentile(times, 0.99) <= 5000);
});

// ------------------------------------------------------------------ HU-04

test('TC-133 Descartar un cambio offline que genera conflicto', async (t) => {
  const { e, juan, reception, client } = await setup(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const r = await e.attend('En lavado', { client, washer: juan, reception });
  const localVersion = e.attention(r.id).version; // la tablet guardó "En lavado" con esta versión
  const fix = await e.api('POST', `/api/staff/attentions/${r.id}/correct`, { user: admin, body: { status: 'En espera', reason: 'Error del lavador' } });
  assert.equal(fix.status, 200);
  const stale = await e.api('POST', `/api/staff/attentions/${r.id}/status`, { user: juan, body: { status: 'En lavado', version: localVersion } });
  assert.deepEqual([stale.status, stale.body.code], [409, 'VERSION_CONFLICT']);
  assert.equal(e.attention(r.id).status, 'En espera', 'prevalece el estado vigente del servidor');
  const current = (await e.api('GET', '/api/staff/my-attentions', { user: juan })).body.attentions.find((a) => a.id === r.id);
  assert.equal(current.status, 'En espera');
});

test('TC-172 Rechazar el cambio de una atención "Cerrado" o "No asistió"', async (t) => {
  const { e, juan, luis, reception, client } = await setup(t);
  const cashier = await e.staff('Cajero');
  const closed = await e.attend('Listo para recoger', { client, washer: juan, reception });
  assert.equal((await e.pay(cashier, closed.id, 15)).status, 201);
  const missed = await e.booked(await e.client({ doc: '71234567' }), juan, { hour: 16 });
  e.clock.set(day(16, 11));
  void luis;
  for (const id of [closed.id, missed.id]) assert.equal((await e.move(juan, id, 'En lavado')).status, 403, `atención ${id}`);
  assert.equal(e.attention(closed.id).status, 'Cerrado');
  assert.equal(e.reservation(missed.id).status, 'no_asistio');
});

uiTest('TC-173 Mostrar la atención al lavador cuando recepción confirma el ingreso', async (t, browser) => {
  const { e, juan, reception, client } = await setup(t, day(6, 30));
  const r = await e.booked(client, juan, { hour: 10, vehicle: 'SUV', pack: 'Completo' });
  e.clock.set(day(9, 58));
  const page = await staffLogin(e, browser, juan);
  await page.waitFor("document.querySelectorAll('#washing li:not(.empty)').length === 0");
  await page.eval('window.__noReload = true');
  const scan = await e.scan(reception, r.qr);
  assert.equal((await e.intake(reception, scan.body)).status, 201);
  const saved = Date.now();
  await page.waitFor("document.querySelector('#washing li .status')?.textContent === 'En espera'", 5000);
  assert.ok(Date.now() - saved <= 5000);
  assert.match(await page.text('#washing li'), /SUV · Completo/);
  assert.equal(await page.eval('window.__noReload'), true);
});

// ------------------------------------------------------------------ HU-05

test('TC-134 Rechazar placa con formato inválido y pasar a mayúsculas', async (t) => {
  const { e, juan, luis, reception } = await setup(t);
  const [a, b] = [await e.booked(await e.client({ doc: '71234567' }), juan), await e.booked(await e.client({ doc: '71234568' }), luis)];
  e.clock.set(day(9, 55));
  const first = await e.scan(reception, a.qr);
  const saved = await e.intake(reception, first.body, { plate: 'abc-123' });
  assert.deepEqual([saved.status, saved.body.plate], [201, 'ABC-123']);
  assert.equal(e.attention(a.id).plate, 'ABC-123');
  const second = await e.scan(reception, b.qr);
  const bad = await e.intake(reception, second.body, { plate: 'AB#-123' });
  assert.deepEqual([bad.status, bad.body.message], [422, 'Placa con formato inválido']);
  assert.equal(e.attention(b.id), undefined);
});

test('TC-136 Impedir alterar las notas guardadas', async (t) => {
  const { e, juan, reception, client } = await setup(t);
  const r = await e.attend('En espera', { client, washer: juan, reception, intake: { note: 'Rayón puerta izquierda' } });
  for (const method of ['PUT', 'PATCH', 'DELETE']) {
    const res = await e.api(method, `/api/staff/attentions/${r.id}/note`, { user: reception, body: { note: 'Sin daños' } });
    assert.ok([403, 405].includes(res.status), `${method} -> ${res.status}`);
  }
  assert.equal(e.attention(r.id).note, 'Rayón puerta izquierda');
});

test('TC-174 Buscar la reserva por el documento del cliente', async (t) => {
  const { e, juan, reception, client } = await setup(t);
  const r = await e.booked(client, juan);
  e.clock.set(day(9, 55));
  const found = await search(e, reception, client.doc);
  assert.deepEqual(found.body.reservations.map((x) => x.id), [r.id]);
  const scan = await scanById(e, reception, r.id);
  assert.equal(scan.status, 200);
  assert.equal((await e.intake(reception, scan.body)).status, 201);
  assert.equal(e.attention(r.id).status, 'En espera');
  const log = e.db.get('SELECT s.doc_number doc FROM manual_scans m JOIN staff s ON s.id = m.user_id WHERE m.reservation_id = ?', r.id);
  assert.equal(log.doc, '40112277');
});

test('TC-175 Aplicar la ventana del QR a la búsqueda manual', async (t) => {
  const { e, juan, reception } = await setup(t);
  await e.db.run('DELETE FROM clients');
  const cases = [['45678912', 10, [9, 44], 422], ['71234567', 11, [10, 45], 200], ['71234568', 12, [12, 10], 200], ['71234569', 15, [15, 11], 422]];
  const booked = [];
  for (const [doc, hour] of cases) booked.push(await e.booked(await e.client({ doc }), juan, { hour }));
  for (const [i, [doc, , [h, m], expected]] of cases.entries()) {
    e.clock.set(day(h, m));
    const found = await search(e, reception, doc);
    assert.equal(found.body.reservations.length, 1, doc);
    const scan = await scanById(e, reception, booked[i].id);
    assert.equal(scan.status, expected, `${doc} a las ${h}:${m}`);
    if (expected === 422) assert.equal(scan.body.message, 'QR fuera del horario de atención');
    else assert.equal((await e.intake(reception, scan.body)).status, 201);
  }
  assert.equal(e.count('attentions'), 2);
});

test('TC-176 Rechazar el reescaneo fuera de la ventana tras un ingreso no guardado', async (t) => {
  const { e, juan, reception, client } = await setup(t);
  const r = await e.booked(client, juan);
  e.clock.set(day(9, 58));
  assert.equal((await e.scan(reception, r.qr)).status, 200);
  e.clock.set(day(10, 11)); // la app se cerró sin guardar el ingreso
  const again = await e.scan(reception, r.qr);
  assert.deepEqual([again.status, again.body.message], [422, 'QR fuera del horario de atención']);
  assert.equal(e.count('attentions'), 0);
});

test('TC-177 Rechazar un ingreso sin reserva de la aplicación', async (t) => {
  const { e, reception } = await setup(t);
  const walkIn = await e.client({ doc: '71234570' });
  e.clock.set(day(9, 55));
  assert.deepEqual((await search(e, reception, walkIn.doc)).body.reservations, []);
  const direct = await e.api('POST', '/api/staff/attentions/9999/intake', { user: reception, body: { plate: 'ABC-123', ticket: 'x' } });
  assert.equal(direct.status, 422);
  assert.equal(e.count('attentions'), 0);
});
