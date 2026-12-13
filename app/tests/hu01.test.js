// HU-01: Registro seguro e inicio de sesión
import { test } from 'node:test';
import { env, assert, PASSWORD } from './helpers.js';
import { uiTest } from './ui.js';
import { MINUTE } from '../src/clock.js';

const valid = {
  docType: 'DNI', docNumber: '45678912', names: 'Ana', surnames: 'Pérez Soto',
  phone: '987654321', email: 'ana.perez@dominio.com', password: PASSWORD,
};
const register = (e, changes = {}, key) => e.api('POST', '/api/client/register', { body: { ...valid, ...changes }, key });
const login = (e, password, docNumber = '45678912') =>
  e.api('POST', '/api/client/login', { body: { docType: 'DNI', docNumber, password } });
const recover = (e, email) => e.api('POST', '/api/client/recover', { body: { email } });
const linkToken = (e) => e.providers.emails.at(-1).text.match(/reset=([0-9a-f]+)/)[1];
const reset = (e, token, password) => e.api('POST', '/api/client/reset', { body: { token, password } });

async function fillRegister(page, data) {
  await page.click('[data-go=register]');
  await page.fill(Object.fromEntries(Object.entries(data).map(([k, v]) => [`#register-form [name=${k}]`, v])));
}

uiTest('TC-001 Registrar un cliente nuevo con DNI', async (t, browser) => {
  const e = await env(t);
  const page = await browser.page();
  await page.goto(`${e.url}/cliente.html`);
  await fillRegister(page, valid);
  await page.click('#register-button');
  await page.see('#message', 'Registro exitoso');
  assert.equal(e.count('clients'), 1);
});

test('TC-002 Aceptar CE en sus longitudes límite', async (t) => {
  const e = await env(t);
  assert.equal((await register(e, { docType: 'CE', docNumber: '001234567', email: 'ce9@dominio.com' })).status, 201);
  assert.equal((await register(e, { docType: 'CE', docNumber: '001234567890', email: 'ce12@dominio.com' })).status, 201);
});

test('TC-003 Rechazar documentos fuera de longitud', async (t) => {
  const e = await env(t);
  for (const [docType, docNumber] of [['DNI', '4567891'], ['DNI', '456789123'], ['CE', '00123456'], ['CE', '0012345678901']]) {
    assert.equal((await register(e, { docType, docNumber })).status, 422, `${docType} ${docNumber}`);
  }
  assert.equal(e.count('clients'), 0);
});

test('TC-004 Aceptar contraseña de 6 y de 8 caracteres', async (t) => {
  const e = await env(t);
  for (const [docNumber, email, password] of [['45678001', 'clave6@dominio.com', 'Lav@26'], ['45678002', 'clave8@dominio.com', 'Lava@202']]) {
    const r = await register(e, { docNumber, email, password });
    assert.equal(r.status, 201);
    assert.equal(r.body.message, 'Registro exitoso');
  }
});

async function rejectPasswords(t, passwords) {
  const e = await env(t);
  for (const password of passwords) {
    const r = await register(e, { password });
    assert.equal(r.status, 422, password);
    assert.equal(r.body.message, 'Contraseña no cumple formato');
  }
  assert.equal(e.count('clients'), 0);
}
test('TC-005 Rechazar contraseña de 5 y de 9 caracteres', (t) => rejectPasswords(t, ['La@26', 'Lava@2026']));
test('TC-006 Rechazar contraseña sin letra, número o carácter especial', (t) => rejectPasswords(t, ['1234@567', 'Lava@abc', 'Lava2026']));

test('TC-007 Rechazar celular o correo con formato inválido', async (t) => {
  const e = await env(t);
  for (const [field, value] of [['phone', '887654321'], ['phone', '98765432'], ['phone', '9876543210'], ['email', 'ana.perez@']]) {
    const r = await register(e, { [field]: value });
    assert.equal(r.status, 422, value);
    assert.equal(r.body.field, field);
  }
  assert.equal(e.count('clients'), 0);
});

async function duplicate(t, changes) {
  const e = await env(t);
  await register(e);
  const r = await register(e, changes);
  assert.equal(r.status, 409);
  assert.equal(r.body.message, 'Usuario se encuentra registrado');
  assert.equal(e.count('clients'), 1);
}
test('TC-008 Rechazar documento ya registrado', (t) => duplicate(t, { email: 'otro@dominio.com' }));
test('TC-009 Rechazar correo ya registrado en otro documento', (t) => duplicate(t, { docNumber: '71234567' }));

uiTest('TC-010 Crear una sola cuenta ante doble toque', async (t, browser) => {
  const e = await env(t);
  const page = await browser.page();
  await page.goto(`${e.url}/cliente.html`);
  await fillRegister(page, valid);
  // Se registran las respuestas para comprobar que ambas devuelven el resultado de la primera.
  await page.eval(`window.__replies = []; const f = window.fetch;
    window.fetch = async (...a) => { const r = await f(...a); window.__replies.push([r.status, await r.clone().text()]); return r; };
    const b = document.querySelector('#register-button'); b.click(); b.click(); true`);
  await page.waitFor('window.__replies.length === 2');
  const [first, second] = await page.eval('window.__replies');
  assert.equal(first[0], 201);
  assert.deepEqual(second, first);
  assert.equal(e.count('clients'), 1);
});

test('TC-011 Iniciar sesión con credenciales correctas', async (t) => {
  const e = await env(t);
  await e.client({ login: false });
  const r = await login(e, PASSWORD);
  assert.equal(r.status, 200);
  assert.ok(r.body.token);
});

test('TC-012 Rechazar contraseña incorrecta', async (t) => {
  const e = await env(t);
  await e.client({ login: false });
  const wrong = await login(e, 'Lava@999');
  const unknown = await login(e, PASSWORD, '11111111');
  assert.equal(wrong.status, 401);
  assert.equal(wrong.body.token, undefined);
  assert.deepEqual(wrong.body, unknown.body, 'el mensaje no revela qué dato falló');
});

test('TC-013 Responder igual con correo registrado y no registrado', async (t) => {
  const e = await env(t);
  await e.client({ email: 'ana.perez@dominio.com', login: false });
  const known = await recover(e, 'ana.perez@dominio.com');
  const unknown = await recover(e, 'nadie@dominio.com');
  assert.equal(known.status, 202);
  assert.deepEqual(unknown, known);
  assert.equal(known.body.message, 'Si el correo está registrado, recibirás un enlace');
  assert.deepEqual(e.providers.emails.map((m) => m.to), ['ana.perez@dominio.com']);
});

test('TC-014 Validar vigencia del enlace de recuperación', async (t) => {
  const e = await env(t);
  for (const [doc, age, expected] of [['45678912', 14 * MINUTE + 59_000, 200], ['45678002', 15 * MINUTE + 1000, 410]]) {
    await e.client({ doc, login: false });
    await recover(e, `c${doc}@dominio.com`);
    const token = linkToken(e);
    await e.clock.advance(age);
    const r = await reset(e, token, 'Auto#27');
    assert.equal(r.status, expected);
    if (expected === 410) assert.equal(r.body.message, 'Enlace caducado y/o utilizado');
    assert.equal((await login(e, 'Auto#27', doc)).status, expected === 200 ? 200 : 401);
    assert.equal((await login(e, PASSWORD, doc)).status, expected === 200 ? 401 : 200);
  }
});

test('TC-015 Rechazar enlace ya utilizado', async (t) => {
  const e = await env(t);
  await e.client({ login: false });
  await recover(e, 'c45678912@dominio.com');
  const token = linkToken(e);
  assert.equal((await reset(e, token, 'Auto#27')).status, 200);
  await e.clock.advance(2 * MINUTE);
  const again = await reset(e, token, 'Auto#28');
  assert.equal(again.status, 410);
  assert.equal(again.body.message, 'Enlace caducado y/o utilizado');
  assert.equal((await login(e, 'Auto#27')).status, 200);
  assert.equal((await login(e, 'Auto#28')).status, 401);
});

test('TC-102 No exponer contraseñas en texto plano', async (t) => {
  const e = await env(t);
  const captured = [];
  for (const method of ['log', 'error', 'warn']) t.mock.method(console, method, (...args) => captured.push(args.join(' ')));
  const responses = [await register(e), await login(e, PASSWORD)];
  const tables = e.db.all("SELECT name FROM sqlite_master WHERE type = 'table'").map((r) => r.name);
  const dump = JSON.stringify(tables.map((name) => e.db.all(`SELECT * FROM ${name}`)));
  assert.match(e.db.get('SELECT pass_hash FROM clients').pass_hash, /^scrypt\$[0-9a-f]+\$[0-9a-f]{64}$/);
  for (const text of [JSON.stringify(responses), dump, e.logs.join('\n'), captured.join('\n')]) {
    assert.ok(!text.includes(PASSWORD));
  }
});

test('TC-113 Aceptar el enlace a los 15 minutos exactos', async (t) => {
  const e = await env(t);
  await e.client({ login: false });
  await recover(e, 'c45678912@dominio.com');
  const token = linkToken(e);
  await e.clock.advance(15 * MINUTE);
  assert.equal((await reset(e, token, 'Auto#29')).status, 200);
  assert.equal((await login(e, 'Auto#29')).status, 200);
});

test('TC-117 Crear una sola cuenta ante registros simultáneos', async (t) => {
  const e = await env(t);
  const results = await Promise.all([
    register(e, { docNumber: '45678099', email: 'uno@dominio.com' }, 'k-1'),
    register(e, { docNumber: '45678099', email: 'dos@dominio.com' }, 'k-2'),
  ]);
  assert.deepEqual(results.map((r) => r.status).sort(), [201, 409]);
  assert.equal(results.find((r) => r.status === 409).body.message, 'Usuario se encuentra registrado');
  assert.equal(e.count('clients'), 1);
});

test('TC-119 Rechazar contraseña fuera de política al recuperar', async (t) => {
  const e = await env(t);
  await e.client({ login: false });
  for (const password of ['La@26', 'Lava@2026', 'Lava2026']) {
    await recover(e, 'c45678912@dominio.com');
    const r = await reset(e, linkToken(e), password);
    assert.equal(r.status, 422, password);
    assert.equal(r.body.message, 'Contraseña no cumple formato');
    assert.equal((await login(e, PASSWORD)).status, 200);
  }
});
