// Interfaz responsive y experiencia de usuario (no forman parte de la matriz TC).
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { env, assert, DATE } from './helpers.js';
import { uiTest } from './ui.js';
import { clientLogin, staffLogin } from './browser.js';

// PNG válido de 1x1 para comprobar que las miniaturas se dibujan.
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhWpH9AAAAABJRU5ErkJggg==', 'base64');

async function setup(t) {
  const e = await env(t);
  const washers = await e.washers();
  const reception = await e.staff('Recepcionista', { device: 'TAB-2' });
  const cashier = await e.staff('Cajero');
  const admin = await e.staff('Administrador');
  const client = await e.client();
  return { e, ...washers, reception, cashier, admin, client };
}

/** Los rangos rápidos usan la fecha del dispositivo: el reloj del servidor se alinea con ella. */
const syncClock = (e) => {
  const parts = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Lima', dateStyle: 'short', timeStyle: 'short' }).format(Date.now());
  e.clock.set(parts.replace(/\s+/, ' '));
};

const answer = async (page, value) => {
  await page.click(`dialog[open] button[value=${value}]`);
  await page.waitFor("!document.querySelector('dialog[open]')");
};

uiTest('UX-01 Cancelar una reserva pide confirmación', async (t, browser) => {
  const { e, juan, client } = await setup(t);
  const { id } = await e.booked(client, juan);
  const page = await clientLogin(e, browser, client);
  const cancel = `#reservations [data-action=cancel][data-id="${id}"]`;

  await page.click(cancel);
  await page.see('dialog[open]', '¿Cancelar la reserva?');
  await answer(page, 'no');
  assert.equal(e.reservation(id).status, 'reservada');

  await page.click(cancel);
  await answer(page, 'yes');
  await page.waitFor(`!document.querySelector('${cancel}')`);
  assert.equal(e.reservation(id).status, 'cancelada');
});

uiTest('UX-02 Dar de baja y restablecer clave piden confirmación', async (t, browser) => {
  const { e, admin, pedro } = await setup(t);
  const page = await staffLogin(e, browser, admin);
  const item = `#users li[data-id="${pedro.id}"]`;
  const row = () => e.db.get('SELECT status, pass_hash FROM staff WHERE id = ?', pedro.id);
  await page.click('[data-view=users]');
  const before = row().pass_hash;

  await page.click(`${item} [data-action=reset-password]`);
  await answer(page, 'no');
  assert.equal(row().pass_hash, before);
  await page.click(`${item} [data-action=reset-password]`);
  await answer(page, 'yes');
  await page.waitFor("!document.querySelector('#message').hidden");
  assert.notEqual(row().pass_hash, before);

  await page.click(`${item} [data-action=deactivate]`);
  await answer(page, 'no');
  assert.equal(row().status, 'Activo');
  await page.click(`${item} [data-action=deactivate]`);
  await answer(page, 'yes');
  await page.see(`${item} .status`, 'Inactivo');
  assert.equal(row().status, 'Inactivo');
});

uiTest('UX-03 Caja muestra el vuelto o el faltante mientras se escribe', async (t, browser) => {
  const { e, juan, reception, cashier, client } = await setup(t);
  const { id } = await e.attend('Listo para recoger', { client, washer: juan, reception });
  const page = await staffLogin(e, browser, cashier);
  const item = `#cashier li[data-id="${id}"]`;
  for (const [received, expected] of [['10', 'Faltan S/ 5.00'], ['20', 'Vuelto: S/ 5.00'], ['15', 'Vuelto: S/ 0.00'], ['', '']]) {
    await page.fill({ [`${item} input`]: received });
    assert.equal(await page.text(`${item} .change`), expected, `efectivo ${received || 'vacío'}`);
  }
  assert.equal(e.count('payments'), 0);
});

uiTest('UX-04 Recepción: placa, contador de nota y miniaturas', async (t, browser) => {
  const { e, juan, reception, client } = await setup(t);
  const { id, qr } = await e.booked(client, juan);
  e.clock.set(`${DATE} 09:55`);
  const dir = await mkdtemp(join(tmpdir(), 'carwash-ux-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  const photos = [join(dir, 'a.png'), join(dir, 'b.png')];
  for (const file of photos) await writeFile(file, PNG);

  const page = await staffLogin(e, browser, reception);
  await page.fill({ '#scan-form [name=qr]': qr });
  await page.click('#scan-form button');
  await page.waitFor("!document.querySelector('#intake-form').hidden");

  const plate = () => page.eval("document.querySelector('#plate').value");
  await page.fill({ '#plate': 'abc12' });
  assert.equal(await plate(), 'ABC12', 'una placa incompleta no se altera');
  await page.fill({ '#plate': 'abc123' });
  assert.equal(await plate(), 'ABC-123');

  await page.fill({ '#intake-form [name=note]': 'Rayón' });
  assert.equal(await page.text('#note-count'), '5 / 100');
  await page.upload('#intake-form [name=photos]', photos);
  await page.waitFor("[...document.querySelectorAll('#thumbs img')].filter((i) => i.naturalWidth > 0).length === 2");
  assert.equal(await page.visible('#no-damage'), false);

  await page.click('#intake-save');
  await page.see('#message', 'En espera');
  assert.equal(e.attention(id).plate, 'ABC-123');
});

uiTest('UX-05 El lavador ve la barra de avance', async (t, browser) => {
  const { e, juan, reception, client } = await setup(t);
  const { id } = await e.attend('En espera', { client, washer: juan, reception });
  e.clock.set(`${DATE} 10:00`);
  const page = await staffLogin(e, browser, juan);
  const item = `#washing li[data-id="${id}"]`;
  const done = () => page.eval(`document.querySelectorAll('${item} .progress span.done').length`);
  await page.waitFor(`!!document.querySelector('${item} .progress')`);
  assert.equal(await done(), 1);
  await page.click(`${item} .save`);
  await page.see(`${item} .status`, 'En lavado');
  await page.waitFor(`document.querySelectorAll('${item} .progress span.done').length === 2`);
});

uiTest('UX-06 Reporte: rangos rápidos', async (t, browser) => {
  const { e, admin } = await setup(t);
  syncClock(e);
  const page = await staffLogin(e, browser, admin);
  await page.click('[data-view=report]');
  // Los rangos usan la fecha del dispositivo en hora de Perú.
  const day = (ago) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima' }).format(Date.now() - ago * 86_400_000);
  for (const range of [0, 6, 29]) {
    await page.eval("document.querySelector('#report').innerHTML = ''");
    await page.click(`#report-form [data-range="${range}"]`);
    await page.see('#report', 'Total en efectivo');
    assert.deepEqual(await page.eval("['from', 'to'].map((n) => document.querySelector('#report-form').elements[n].value)"), [day(range), day(0)]);
  }
});

uiTest('UX-07 Mostrar contraseña y requisitos de la clave nueva', async (t, browser) => {
  const e = await env(t);
  const page = await browser.page();
  await page.goto(`${e.url}/cliente.html`);
  await page.click('[data-go=register]');
  const input = '#register-form [name=password]';
  const met = () => page.eval("document.querySelectorAll('#register-form .rules li.met').length");
  for (const [value, expected] of [['', 0], ['abc', 1], ['abc123', 3], ['Lava@202', 4], ['Lava@2026', 3]]) {
    await page.fill({ [input]: value });
    assert.equal(await met(), expected, `clave "${value}"`);
  }
  const type = () => page.eval(`document.querySelector('${input}').type`);
  await page.click('#register-form .reveal input');
  assert.equal(await type(), 'text');
  await page.click('#register-form .reveal input');
  assert.equal(await type(), 'password');
});

uiTest('UX-08 El aviso de error permanece y se cierra al tocarlo', async (t, browser) => {
  const e = await env(t);
  const page = await browser.page();
  await page.goto(`${e.url}/cliente.html`);
  await page.fill({ '#login-form [name=docNumber]': '00000000', '#login-form [name=password]': 'Nada@123' });
  await page.click('#login-form button');
  await page.waitFor("document.querySelector('#message').className === 'error' && !document.querySelector('#message').hidden");
  assert.equal(await page.eval("document.querySelector('#message').getAttribute('role')"), 'alert');
  await page.click('#message');
  assert.equal(await page.visible('#message'), false);
});

uiTest('UX-09 Sin desplazamiento horizontal en un celular de 375 px', async (t, browser) => {
  const { e, juan, luis, reception, cashier, admin, client } = await setup(t);
  await e.booked(client, juan, { hour: 12 });
  await e.attend('Listo para recoger', { client, washer: luis, reception });
  syncClock(e);
  const fits = async (page, screen) => {
    const width = await page.eval('document.documentElement.scrollWidth');
    assert.ok(width <= 375, `${screen}: ${width} px`);
  };

  const page = await browser.page();
  await page.resize(375, 812);
  await page.goto(`${e.url}/`);
  await fits(page, 'inicio');
  await page.goto(`${e.url}/cliente.html`);
  await fits(page, 'ingreso del cliente');
  await page.click('[data-go=register]');
  await fits(page, 'registro');

  const app = await clientLogin(e, browser, client);
  await app.resize(375, 812);
  await fits(app, 'reservas');

  const office = await staffLogin(e, browser, admin);
  await office.resize(375, 812);
  await fits(office, 'recepción');
  for (const view of ['cashier', 'report', 'users']) {
    await office.click(`[data-view=${view}]`);
    if (view === 'report') await office.click('#report-form [data-range="0"]');
    await office.waitFor(`!!document.querySelector('#view-${view}').querySelector('li, table')`);
    await fits(office, view);
  }

  const washing = await staffLogin(e, browser, juan);
  await washing.resize(375, 812);
  await fits(washing, 'lavado');

  const till = await staffLogin(e, browser, cashier);
  await till.resize(375, 812);
  await fits(till, 'caja');
});
