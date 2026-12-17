// HU-05: Registro de ingreso y daños previos
import { test } from 'node:test';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { env, assert, image, DATE } from './helpers.js';
import { uiTest } from './ui.js';
import { staffLogin } from './browser.js';

async function setup(t, start = `${DATE} 07:00`) {
  const e = await env(t, start);
  const washers = await e.washers();
  const reception = await e.staff('Recepcionista');
  const client = await e.client();
  return { e, ...washers, reception, client };
}
/** Reserva de las 10:00 con el reloj ya puesto en `at`. */
async function reserved(t, at = '10:00') {
  const s = await setup(t);
  s.r = await s.e.booked(s.client, s.juan);
  s.e.clock.set(`${DATE} ${at}`);
  return s;
}
async function scanned(t) {
  const s = await reserved(t);
  s.scan = (await s.e.scan(s.reception, s.r.qr)).body;
  return s;
}

async function photoFiles(t, count, bytes) {
  const dir = await mkdtemp(join(tmpdir(), 'carwash-fotos-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const files = [];
  for (let i = 0; i < count; i++) {
    files.push(join(dir, `danio${i + 1}.jpg`));
    await writeFile(files[i], Buffer.from(image('jpeg', bytes).data, 'base64'));
  }
  return files;
}

async function scanOnScreen(page, qr) {
  await page.fill({ '#scan-form [name=qr]': qr });
  await page.click('#scan-form button');
}

uiTest('TC-032 Impedir el escaneo sin conexión', async (t, browser) => {
  const { e, reception, r } = await reserved(t, '10:05');
  const page = await staffLogin(e, browser, reception);
  await e.offline();
  await scanOnScreen(page, r.qr);
  await page.see('#message', 'No se encuentra conectado a una red');
  assert.equal(await page.visible('#intake-form'), false);
  assert.equal(await page.visible('#queue'), false, 'no se encola ninguna atención');
  e.clock.set(`${DATE} 10:08`);
  await e.online();
  assert.equal(e.count('attentions'), 0);
  await page.click('#scan-form button');
  await page.waitFor("!document.querySelector('#intake-form').hidden");
  await page.fill({ '#intake-form [name=plate]': 'ABC-123' });
  await page.click('#intake-save');
  await page.see('#message', 'En espera');
  assert.equal(e.attention(r.id).status, 'En espera');
});

uiTest('TC-049 Denegar recepción a cajero y lavador', async (t, browser) => {
  const { e, juan, r } = await reserved(t);
  const cashier = await e.staff('Cajero');
  for (const user of [cashier, juan]) {
    const page = await staffLogin(e, browser, user);
    assert.ok(!(await page.text('#menu')).includes('Recepción'), user.role);
    assert.equal((await e.scan(user, r.qr)).status, 403);
  }
});

test('TC-050 Registrar el ingreso con evidencia', async (t) => {
  const { e, reception, r } = await reserved(t, '09:55');
  const scan = await e.scan(reception, r.qr);
  assert.equal(scan.status, 200);
  const saved = await e.intake(reception, scan.body, {
    note: 'Rayón puerta izquierda', photos: [image('jpeg', 2 * 1048576), image('jpeg', 2 * 1048576)],
  });
  assert.equal(saved.status, 201);
  assert.equal(saved.body.status, 'En espera');
  assert.equal(e.count('photos'), 2);
});

async function windowCase(t, times, expected) {
  const { e, reception, client, juan, luis } = await setup(t);
  const qrs = [await e.booked(client, juan), await e.booked(client, luis)].map((x) => x.qr);
  for (const [i, at] of times.entries()) {
    e.clock.set(`${DATE} ${at}`);
    assert.equal((await e.scan(reception, qrs[i])).status, expected, at);
  }
  assert.equal(e.count('attentions'), 0, 'el escaneo solo valida: el ingreso se crea al guardar');
}
test('TC-051 Aceptar escaneo en los bordes de la ventana', (t) => windowCase(t, ['09:45', '10:10'], 200));
test('TC-052 Rechazar escaneo fuera de la ventana', (t) => windowCase(t, ['09:44', '10:11'], 422));

test('TC-053 Rechazar QR reutilizado', async (t) => {
  const { e, reception, r, scan } = await scanned(t);
  assert.equal((await e.intake(reception, scan)).status, 201);
  const again = await e.scan(reception, r.qr);
  assert.deepEqual([again.status, again.body.code, again.body.message], [422, 'QR_ALREADY_USED', 'QR no disponible']);
});

test('TC-054 Crear una sola atención ante escaneo en dos tablets', async (t) => {
  const { e, reception, r } = await reserved(t);
  const second = await e.staff('Recepcionista', { device: 'TAB-2' });
  // Escanear no consume el QR: ambas tablets pueden leerlo.
  const scans = await Promise.all([e.scan(reception, r.qr), e.scan(second, r.qr)]);
  assert.deepEqual(scans.map((x) => x.status), [200, 200]);
  // El QR se consume al guardar: solo un ingreso se crea.
  const saves = await Promise.all([e.intake(reception, scans[0].body), e.intake(second, scans[1].body)]);
  assert.deepEqual(saves.map((x) => x.status).sort(), [201, 422]);
  assert.equal(saves.find((x) => x.status === 422).body.message, 'QR no disponible');
  assert.equal(e.count('attentions'), 1);
});

uiTest('TC-055 Exigir la placa', async (t, browser) => {
  const { e, reception, r } = await reserved(t);
  const page = await staffLogin(e, browser, reception);
  await scanOnScreen(page, r.qr);
  await page.click('#intake-save');
  await page.see('#message', 'Para continuar, debe ingresar placa del automóvil');
  assert.equal(await page.visible('#intake-form'), true);
  assert.equal(e.attention(r.id), undefined, 'sin placa no se crea la atención');
  assert.equal(e.reservation(r.id).status, 'reservada');
});

test('TC-056 Validar longitud y formato de la placa', async (t) => {
  const { e, reception, scan } = await scanned(t);
  for (const plate of ['ABC-12', 'ABC-1234', 'ABC123', 'AB#-123']) {
    assert.equal((await e.intake(reception, scan, { plate })).status, 422, plate);
  }
  assert.equal((await e.intake(reception, scan, { plate: 'ABC-123' })).status, 201);
});

test('TC-057 Aceptar ingreso sin fotos ni nota', async (t) => {
  const { e, reception, scan } = await scanned(t);
  const r = await e.intake(reception, scan, { note: '', photos: [] });
  assert.equal(r.status, 201);
  assert.equal(r.body.damage, 'Sin daños visibles');
  assert.equal(e.attention(scan.id).no_damage, 1);
});

test('TC-058 Aceptar los máximos de fotos y nota', async (t) => {
  const { e, reception, scan } = await scanned(t);
  const photos = [1, 2, 3].map(() => image('png', 10_485_760));
  const r = await e.intake(reception, scan, { note: 'A'.repeat(100), photos });
  assert.equal(r.status, 201, JSON.stringify(r.body));
  assert.equal(e.count('photos', 'length(data) = 10485760'), 3);
});

test('TC-059 Rechazar cantidad o nota excedida', async (t) => {
  const { e, reception, scan } = await scanned(t);
  const four = [1, 2, 3, 4].map(() => image('jpeg', 1048576));
  assert.equal((await e.intake(reception, scan, { photos: four })).status, 422);
  assert.equal((await e.intake(reception, scan, { note: 'A'.repeat(101) })).status, 422);
  assert.equal(e.count('photos'), 0);
});

test('TC-060 Rechazar formato o peso no permitido', async (t) => {
  const { e, reception, scan } = await scanned(t);
  assert.equal((await e.intake(reception, scan, { photos: [image('gif', 1048576)] })).status, 415);
  assert.equal((await e.intake(reception, scan, { photos: [image('png', 10_485_761)] })).status, 413);
  assert.equal(e.count('photos'), 0);
});

test('TC-061 Impedir alterar fotografías guardadas', async (t) => {
  const { e, reception, scan } = await scanned(t);
  await e.intake(reception, scan, { photos: [image()] });
  const before = e.db.get('SELECT * FROM photos');
  const path = `/api/staff/attentions/${scan.id}/photos`;
  for (const [method, url] of [['PUT', `${path}/${before.id}`], ['DELETE', `${path}/${before.id}`], ['POST', path]]) {
    assert.equal((await e.api(method, url, { user: reception, body: image() })).status, 405, method);
  }
  // La base de datos también lo impide.
  assert.throws(() => e.db.run('DELETE FROM photos'), /immutable/);
  assert.throws(() => e.db.run("UPDATE photos SET mime = 'x'"), /immutable/);
  assert.throws(() => e.db.run("INSERT INTO photos (reservation_id, mime, data) VALUES (?, 'x', x'00')", scan.id), /already saved/);
  assert.deepEqual(e.db.all('SELECT * FROM photos'), [before]);
});

uiTest('TC-062 Sincronizar el ingreso guardado sin conexión', async (t, browser) => {
  const { e, reception, r } = await reserved(t);
  const files = await photoFiles(t, 3, 5 * 1048576);
  const page = await staffLogin(e, browser, reception);
  await scanOnScreen(page, r.qr);
  await page.waitFor("!document.querySelector('#intake-form').hidden");
  await e.offline();
  await page.fill({ '#intake-form [name=plate]': 'ABC-123', '#intake-form [name=note]': 'Abolladura trasera' });
  await page.upload('#intake-form [name=photos]', files);
  await page.click('#intake-save');
  await page.see('#message', 'Sin conexión');
  await page.reload(); // reiniciar la app sin red
  await page.see('#queue', '1 cambio(s)');
  await e.online();
  await page.waitFor("document.querySelector('#queue').hidden", 20_000);
  const saved = e.attention(r.id);
  assert.deepEqual([saved.status, saved.plate, saved.note], ['En espera', 'ABC-123', 'Abolladura trasera']);
  assert.equal(e.count('photos'), 3);
  assert.equal(e.count('attentions'), 1);
});

uiTest('TC-106 Crear una sola atención ante doble Guardar sin conexión', async (t, browser) => {
  const { e, reception, r } = await reserved(t);
  const files = await photoFiles(t, 1, 2 * 1048576);
  const page = await staffLogin(e, browser, reception);
  await scanOnScreen(page, r.qr);
  await page.waitFor("!document.querySelector('#intake-form').hidden");
  await e.offline();
  await page.fill({ '#intake-form [name=plate]': 'ABC-123' });
  await page.upload('#intake-form [name=photos]', files);
  await page.eval("const b = document.querySelector('#intake-save'); b.click(); b.click(); true");
  await page.see('#queue', '1 cambio(s)');
  await e.online();
  await page.waitFor("document.querySelector('#queue').hidden", 20_000);
  assert.equal(e.count('attentions'), 1);
  assert.equal(e.count('photos'), 1);
  assert.equal(e.count('history', `reservation_id = ${r.id}`), 1);
});

uiTest('TC-107 Permitir el reescaneo tras un ingreso abandonado', async (t, browser) => {
  const { e, reception, r } = await reserved(t);
  const second = await e.staff('Recepcionista', { device: 'TAB-2' });
  const page = await staffLogin(e, browser, reception);
  await scanOnScreen(page, r.qr);
  await page.waitFor("!document.querySelector('#intake-form').hidden");
  await page.reload(); // cerrar la app sin guardar
  assert.equal(await page.visible('#intake-form'), false);
  // El QR sigue disponible dentro de la ventana: se puede volver a escanear, aquí o en otra tablet.
  await scanOnScreen(page, r.qr);
  await page.waitFor("!document.querySelector('#intake-form').hidden");
  const other = await staffLogin(e, browser, second);
  await scanOnScreen(other, r.qr);
  await other.waitFor("!document.querySelector('#intake-form').hidden");
  assert.equal(e.count('attentions'), 0);
  // Sin el ticket del escaneo no se puede forzar el ingreso por API.
  assert.equal((await e.intake(reception, { id: r.id })).status, 422);
  e.clock.set(`${DATE} 10:11`);
  assert.equal((await e.scan(reception, r.qr)).body.message, 'QR fuera del horario de atención');
});

test('TC-109 Permitir recepción y caja al administrador', async (t) => {
  const { e, client, juan, luis, reception } = await setup(t);
  const admin = await e.staff('Administrador');
  e.clock.set(`${DATE} 05:30`);
  const ready = await e.attend('Listo para recoger', { client, washer: luis, reception, hour: 9 });
  e.clock.set(`${DATE} 06:30`);
  const r = await e.booked(client, juan);
  e.clock.set(`${DATE} 10:00`);
  const scan = await e.scan(admin, r.qr);
  assert.equal(scan.status, 200);
  assert.equal((await e.intake(admin, scan.body)).status, 201);
  assert.equal((await e.pay(admin, ready.id, 15)).status, 201);
});
