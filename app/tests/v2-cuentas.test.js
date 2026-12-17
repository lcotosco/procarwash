// HU-01 y HU-08, segunda versión: bloqueos, recuperación, documentos únicos, tablets y claves temporales.
import { test } from 'node:test';
import { performance } from 'node:perf_hooks';
import { env, assert, PASSWORD, STAFF_PASSWORD } from './helpers.js';
import { uiTest } from './ui.js';
import { openDb } from '../src/db.js';
import { fakeClock, MINUTE } from '../src/clock.js';
import { createProviders } from '../src/providers.js';
import { bootstrap } from '../src/seed.js';

const HOUR = 60 * MINUTE;
const LOCKED = 'Cuenta bloqueada. Vuelve a intentarlo en 1 hora';
const valid = {
  docType: 'DNI', docNumber: '45678912', names: 'Ana', surnames: 'Pérez Soto',
  phone: '987654321', email: 'ana.perez@dominio.com', password: PASSWORD,
};
const register = (e, changes = {}, key) => e.api('POST', '/api/client/register', { body: { ...valid, ...changes }, key });
const login = (e, password = PASSWORD, docNumber = '45678912') =>
  e.api('POST', '/api/client/login', { body: { docType: 'DNI', docNumber, password } });
const recover = (e, email = 'ana.perez@dominio.com') => e.api('POST', '/api/client/recover', { body: { email } });
const linkToken = (e, index = -1) => e.providers.emails.at(index).text.match(/reset=([0-9a-f]+)/)[1];
const reset = (e, token, password) => e.api('POST', '/api/client/reset', { body: { token, password } });
/** Los intentos fallidos se envían uno tras otro: el contador depende del orden. */
async function fail(e, count, password = 'Lava@999', doc = '45678912') {
  const results = [];
  for (let i = 0; i < count; i++) results.push(await login(e, password, doc));
  return results;
}
const temporary = (e) => e.providers.emails.at(-1).text.split('Clave temporal: ')[1];
const percentile = (times, p) => [...times].sort((a, b) => a - b)[Math.ceil(times.length * p) - 1];

test('TC-123 Bloquear la cuenta tras 3 intentos fallidos', async (t) => {
  const e = await env(t);
  await e.client({ login: false });
  const wrong = await fail(e, 3);
  assert.deepEqual(wrong.map((r) => r.status), [401, 401, 401]);
  assert.equal(new Set(wrong.map((r) => r.body.message)).size, 1, 'mensaje genérico');
  const fourth = await login(e);
  assert.deepEqual([fourth.status, fourth.body.message], [423, LOCKED]);
  assert.equal(fourth.body.token, undefined);
  assert.equal(e.count('sessions'), 0);
});

test('TC-124 Reiniciar el contador de intentos con un inicio exitoso', async (t) => {
  const e = await env(t);
  await e.client({ login: false });
  await fail(e, 2);
  assert.equal((await login(e)).status, 200);
  assert.deepEqual((await fail(e, 2)).map((r) => r.status), [401, 401]);
  assert.equal((await login(e)).status, 200);
  assert.equal(e.db.get('SELECT failed_attempts n FROM clients').n, 0);
});

test('TC-125 Limitar a 3 solicitudes de recuperación cada 24 horas', async (t) => {
  const e = await env(t, '2026-12-15 08:00');
  await e.client({ email: 'ana.perez@dominio.com', login: false });
  for (let i = 0; i < 3; i++) assert.equal((await recover(e)).status, 202);
  e.clock.set('2026-12-16 07:59');
  const fourth = await recover(e);
  assert.equal(fourth.status, 429);
  assert.equal(e.providers.emails.length, 3, 'la 4.ª no envía correo');
  e.clock.set('2026-12-16 08:01');
  assert.equal((await recover(e)).status, 202);
  assert.equal(e.providers.emails.length, 4);
});

test('TC-126 Anular los enlaces anteriores al pedir uno nuevo', async (t) => {
  const e = await env(t);
  await e.client({ email: 'ana.perez@dominio.com', login: false });
  await recover(e);
  await recover(e);
  const [first, second] = [linkToken(e, 0), linkToken(e, 1)];
  const old = await reset(e, first, 'Nueva@27');
  assert.deepEqual([old.status, old.body.message], [410, 'Enlace caducado y/o utilizado']);
  assert.equal((await reset(e, second, 'Nueva@27')).status, 200);
});

test('TC-127 Validar longitud máxima de nombre, apellidos y correo', async (t) => {
  const e = await env(t);
  const email = (n) => `${'a'.repeat(n - '@dominio.com'.length)}@dominio.com`;
  const cases = [
    [{ names: 'A'.repeat(60) }, 201], [{ names: 'A'.repeat(61) }, 422],
    [{ surnames: 'B'.repeat(60) }, 201], [{ surnames: 'B'.repeat(61) }, 422],
    [{ email: email(60) }, 201], [{ email: email(61) }, 422],
  ];
  for (const [i, [changes, expected]] of cases.entries()) {
    const r = await register(e, { docNumber: String(60000000 + i), email: `u${i}@dominio.com`, ...changes });
    assert.equal(r.status, expected, JSON.stringify(changes).slice(0, 30));
  }
  assert.equal(e.count('clients'), 3);
});

test('TC-144 Levantar el bloqueo pasada 1 hora', async (t) => {
  const e = await env(t, '2026-12-15 08:00');
  await e.client({ login: false });
  await fail(e, 3);
  await e.clock.advance(HOUR - 1000);
  assert.equal((await login(e)).status, 423);
  await e.clock.advance(2000);
  assert.equal((await login(e)).status, 200);
  assert.equal(e.db.get('SELECT failed_attempts n FROM clients').n, 0);
});

test('TC-145 Levantar el bloqueo al cambiar la contraseña con el enlace', async (t) => {
  const e = await env(t, '2026-12-15 08:00');
  await e.client({ email: 'ana.perez@dominio.com', login: false });
  await fail(e, 3);
  await e.clock.advance(10 * MINUTE);
  assert.equal((await login(e)).status, 423);
  await recover(e);
  assert.equal((await reset(e, linkToken(e), 'Nueva@27')).status, 200);
  assert.equal((await login(e, 'Nueva@27')).status, 200);
  assert.equal(e.db.get('SELECT failed_attempts n FROM clients').n, 0);
});

test('TC-146 Enviar un correo de aviso al bloquearse la cuenta', async (t) => {
  const e = await env(t);
  await e.client({ email: 'ana.perez@dominio.com', login: false });
  await fail(e, 3);
  assert.equal((await login(e)).status, 423);
  assert.deepEqual(e.providers.emails.map((m) => m.to), ['ana.perez@dominio.com']);
  assert.match(e.providers.emails[0].subject, /bloqueada/i);
});

test('TC-147 Mantener el bloqueo aunque la clave sea correcta', async (t) => {
  const e = await env(t, '2026-12-15 08:00');
  await e.client({ login: false });
  await fail(e, 3);
  await e.clock.advance(10 * MINUTE);
  const r = await login(e);
  assert.deepEqual([r.status, r.body.message], [423, LOCKED]);
  assert.equal(e.count('sessions'), 0);
});

test('TC-148 Cerrar las sesiones abiertas al cambiar la contraseña', async (t) => {
  const e = await env(t);
  const ana = await e.client({ email: 'ana.perez@dominio.com' });
  const second = (await login(e)).body.token;
  await recover(e);
  assert.equal((await reset(e, linkToken(e), 'Nueva@27')).status, 200);
  for (const token of [ana.token, second]) {
    assert.equal((await e.api('GET', '/api/client/reservations', { token })).status, 401);
  }
  const again = await login(e, 'Nueva@27');
  assert.equal(again.status, 200);
  assert.notEqual(again.body.token, ana.token);
  assert.equal((await e.api('GET', '/api/client/reservations', { token: again.body.token })).status, 200);
});

test('TC-149 Reintentar el correo de recuperación si el servicio falla', async (t) => {
  const e = await env(t);
  await e.client({ email: 'ana.perez@dominio.com', login: false });
  e.providers.emailConfig.failures = 1;
  const r = await recover(e);
  assert.deepEqual([r.status, r.body.message], [202, 'Si el correo está registrado, recibirás un enlace']);
  assert.equal(e.providers.emails.length, 1);
  assert.match(e.providers.emails[0].text, /reset=[0-9a-f]+/);
});

uiTest('TC-150 Mostrar el error y no duplicar la cuenta si el servicio no responde', async (t, browser) => {
  const e = await env(t);
  const page = await browser.page();
  await page.goto(`${e.url}/cliente.html`);
  await page.click('[data-go=register]');
  await page.fill(Object.fromEntries(Object.entries(valid).map(([k, v]) => [`#register-form [name=${k}]`, v])));
  await e.offline();
  await page.click('#register-button');
  await page.see('#message', 'Error al registrar, vuelva a intentarlo');
  await e.online();
  await page.click('#register-button');
  await page.see('#message', 'Registro exitoso');
  assert.equal(e.count('clients'), 1);
});

test('TC-151 Rechazar como cliente el documento de un trabajador activo o inactivo', async (t) => {
  const e = await env(t);
  await e.staff('Lavador', { doc: '40112233', names: 'Juan', surnames: 'Quispe' });
  await e.staff('Lavador', { doc: '40112244', names: 'Pedro', surnames: 'Díaz', status: 'Inactivo' });
  for (const [docNumber, email] of [['40112233', 'juan.cliente@dominio.com'], ['40112244', 'pedro.cliente@dominio.com']]) {
    const r = await register(e, { docNumber, email });
    assert.deepEqual([r.status, r.body.message], [409, 'Usuario se encuentra registrado'], docNumber);
  }
  assert.equal(e.count('clients'), 0);
});

uiTest('TC-152 Mostrar junto al campo los requisitos de la contraseña y los cumplidos', async (t, browser) => {
  const e = await env(t);
  const page = await browser.page();
  await page.goto(`${e.url}/cliente.html`);
  await page.click('[data-go=register]');
  const met = () => page.eval(`[...document.querySelectorAll('#register-form .rules li')].map((li) => [li.textContent, li.classList.contains('met')])`);
  const all = await met();
  assert.equal(all.length, 4);
  assert.deepEqual(all.map(([text]) => text), ['6 a 8 caracteres', 'Una letra', 'Un número', 'Un carácter especial']);
  await page.fill({ '#register-form [name=password]': 'Lava' });
  assert.deepEqual((await met()).filter(([, ok]) => ok).map(([text]) => text), ['Una letra']);
  await page.fill({ '#register-form [name=password]': 'Lava@2' });
  assert.equal((await met()).every(([, ok]) => ok), true);
});

test('TC-153 Cumplir p95 menor o igual a 2 s en registro e inicio de sesión', async (t) => {
  const e = await env(t);
  const registers = [];
  for (let i = 1; i <= 100; i++) {
    const start = performance.now();
    const r = await register(e, { docNumber: String(50000000 + i), email: `carga${i}@dominio.com` });
    registers.push(performance.now() - start);
    assert.equal(r.status, 201);
  }
  const logins = [];
  for (let i = 1; i <= 100; i++) {
    const start = performance.now();
    const r = await login(e, PASSWORD, String(50000000 + i));
    logins.push(performance.now() - start);
    assert.equal(r.status, 200);
  }
  t.diagnostic(`p95 registro ${percentile(registers, 0.95).toFixed(0)} ms, inicio ${percentile(logins, 0.95).toFixed(0)} ms (proveedores simulados)`);
  assert.ok(percentile(registers, 0.95) <= 2000);
  assert.ok(percentile(logins, 0.95) <= 2000);
});

test('TC-207 Devolver la respuesta original si el registro se procesó y la respuesta se perdió', async (t) => {
  const e = await env(t);
  const first = await register(e, {}, 'K-9002'); // el servicio confirmó, pero la respuesta no llegó al cliente
  assert.equal(first.status, 201);
  const retry = await register(e, {}, 'K-9002');
  assert.deepEqual([retry.status, retry.body], [201, first.body]);
  assert.equal(retry.body.message, 'Registro exitoso');
  assert.equal(e.count('clients'), 1);
  const other = await register(e, {}, 'K-9003'); // otra clave sí es un registro nuevo y se rechaza
  assert.deepEqual([other.status, other.body.message], [409, 'Usuario se encuentra registrado']);
});

// ---------------------------------------------------------------- HU-08

const staffLogin = (e, user, password = user.password, device = user.device) => e.login(user, password, device);

test('TC-189 Bloquear al trabajador tras 3 intentos fallidos', async (t) => {
  const e = await env(t);
  const one = await e.staff('Cajero', { doc: '40112266' });
  const two = await e.staff('Cajero', { doc: '40112267' });
  for (let i = 0; i < 2; i++) assert.equal((await staffLogin(e, one, 'Caja@99')).status, 401);
  assert.equal((await staffLogin(e, one)).status, 200);
  assert.equal(e.db.get('SELECT failed_attempts n FROM staff WHERE id = ?', one.id).n, 0);
  for (let i = 0; i < 3; i++) assert.equal((await staffLogin(e, two, 'Caja@99')).status, 401);
  const blocked = await staffLogin(e, two);
  assert.deepEqual([blocked.status, blocked.body.message], [423, LOCKED]);
});

test('TC-190 Desbloquear al trabajador restableciendo su clave', async (t) => {
  const e = await env(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const cashier = await e.staff('Cajero', { doc: '40112267' });
  for (let i = 0; i < 3; i++) await staffLogin(e, cashier, 'Caja@99');
  assert.equal((await staffLogin(e, cashier)).status, 423);
  assert.equal((await e.api('POST', `/api/staff/users/${cashier.id}/reset-password`, { user: admin })).status, 200);
  const temp = temporary(e);
  const entered = await staffLogin(e, cashier, temp);
  assert.deepEqual([entered.status, entered.body.mustChangePassword], [200, true]);
  const blocked = await e.api('GET', '/api/staff/cashier', { token: entered.body.token, device: cashier.device });
  assert.deepEqual([blocked.status, blocked.body.code], [403, 'PASSWORD_CHANGE_REQUIRED']);
  const changed = await e.api('POST', '/api/staff/password', { token: entered.body.token, device: cashier.device, body: { password: 'Caja@27' } });
  assert.equal(changed.status, 200);
  assert.equal((await staffLogin(e, cashier, 'Caja@27')).status, 200);
  assert.equal(e.db.get('SELECT failed_attempts n FROM staff WHERE id = ?', cashier.id).n, 0);
  assert.equal((await staffLogin(e, cashier, STAFF_PASSWORD)).status, 401);
});

test('TC-191 Rechazar como trabajador el documento de un cliente', async (t) => {
  const e = await env(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  await e.client({ doc: '45678912' });
  const staff = e.count('staff');
  const r = await e.api('POST', '/api/staff/users', {
    user: admin, body: { docType: 'DNI', docNumber: '45678912', names: 'Rosa', surnames: 'Díaz Vega', email: 'rosa.diaz@dominio.com', role: 'Cajero' },
  });
  assert.deepEqual([r.status, r.body.message], [409, 'Usuario se encuentra registrado']);
  assert.equal(e.count('staff'), staff);
  assert.equal(e.providers.emails.length, 0);
  assert.equal(e.count('clients'), 1);
});

test('TC-192 Revertir la baja completa si falla la reasignación', async (t) => {
  const e = await env(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const { juan } = await e.washers();
  const ana = await e.client();
  const other = await e.client({ doc: '71234567' });
  const reservations = [await e.booked(ana, juan, { hour: 10 }), await e.booked(other, juan, { hour: 11 })];
  e.db.run("CREATE TRIGGER falla_reasignacion BEFORE UPDATE OF washer_id ON reservations WHEN NEW.hour = 11 BEGIN SELECT RAISE(ABORT, 'falla simulada'); END");
  const r = await e.api('POST', `/api/staff/users/${juan.id}/deactivate`, { user: admin });
  assert.ok(r.status >= 500, `HTTP ${r.status}`);
  assert.equal(e.db.get('SELECT status FROM staff WHERE id = ?', juan.id).status, 'Activo');
  assert.equal(e.count('sessions', `user_id = ${juan.id} AND kind = 'staff' AND revoked = 0`), 1);
  for (const { id } of reservations) {
    assert.equal(e.reservation(id).washer_id, juan.id);
    assert.equal(e.count('qr', `reservation_id = ${id} AND status = 'vigente'`), 1);
  }
  assert.deepEqual([e.providers.sms.length, e.providers.push.length], [0, 0]);
});

test('TC-197 Registrar una tablet reconocida', async (t) => {
  const e = await env(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const { juan } = await e.washers();
  assert.equal((await staffLogin(e, juan, juan.password, 'TAB-05')).status, 403);
  assert.equal((await e.api('POST', '/api/staff/devices', { user: admin, body: { id: 'TAB-05' } })).status, 201);
  assert.equal((await staffLogin(e, juan, juan.password, 'TAB-05')).status, 200);
});

test('TC-198 Denegar el registro de tablets a otros roles', async (t) => {
  const e = await env(t);
  for (const role of ['Cajero', 'Recepcionista']) {
    const user = await e.staff(role);
    assert.equal((await e.api('POST', '/api/staff/devices', { user, body: { id: 'TAB-06' } })).status, 403, role);
  }
  assert.equal(e.count('devices', "id = 'TAB-06'"), 0);
});

test('TC-199 Crear los 2 primeros administradores y la primera tablet en la carga inicial', () => {
  const db = openDb(':memory:');
  const clock = fakeClock();
  clock.set('2026-12-15 08:00');
  const providers = createProviders({ clock });
  bootstrap(db, { clock, providers });
  const admins = () => db.all("SELECT status, must_change FROM staff WHERE role = 'Administrador'").map((row) => ({ ...row }));
  assert.deepEqual(admins(), [{ status: 'Activo', must_change: 1 }, { status: 'Activo', must_change: 1 }]);
  assert.equal(db.all('SELECT * FROM devices').length, 1);
  assert.equal(providers.emails.length, 2);
  bootstrap(db, { clock, providers });
  assert.equal(admins().length, 2);
  assert.equal(db.all('SELECT * FROM devices').length, 1);
  assert.equal(providers.emails.length, 2, 'no se vuelven a emitir claves');
  db.close();
});

uiTest('TC-200 Crear un solo usuario ante doble toque en "Registrar"', async (t, browser) => {
  const { staffLogin: open } = await import('./browser.js');
  const e = await env(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const page = await open(e, browser, admin);
  await page.click('[data-view=users]');
  await page.fill({
    '#user-form [name=docNumber]': '40113344', '#user-form [name=names]': 'Rita', '#user-form [name=surnames]': 'Vega',
    '#user-form [name=email]': 'recep2@dominio.com',
  });
  await page.eval("document.querySelector('#user-form [name=role]').value = 'Recepcionista'");
  // El servicio se hace lento para observar el botón mientras la petición está en curso.
  await page.eval(`window.__calls = 0; const f = window.fetch;
    window.fetch = (u, o) => { if (String(u).endsWith('/api/staff/users') && o.method === 'POST') window.__calls++; return new Promise((r) => setTimeout(() => r(f(u, o)), 700)); };
    const b = document.querySelector('#user-form button'); b.click(); b.click(); true`);
  assert.equal(await page.eval("document.querySelector('#user-form button').disabled"), true);
  await page.waitFor("!document.querySelector('#user-form button').disabled");
  assert.equal(await page.eval('window.__calls'), 1);
  assert.equal(e.count('staff', "doc_number = '40113344'"), 1);
  assert.equal(e.providers.emails.filter((m) => m.to === 'recep2@dominio.com').length, 1);
});

test('Idempotencia del alta de usuarios (complemento de TC-200): la misma clave de idempotencia devuelve la respuesta original', async (t) => {
  const e = await env(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const body = { docType: 'DNI', docNumber: '40113344', names: 'Rita', surnames: 'Vega', email: 'recep2@dominio.com', role: 'Recepcionista' };
  const [a, b] = await Promise.all([1, 2].map(() => e.api('POST', '/api/staff/users', { user: admin, body, key: 'K-8001' })));
  assert.deepEqual([a.status, b.status], [201, 201]);
  assert.deepEqual(a.body, b.body);
  assert.equal(e.count('staff', "doc_number = '40113344'"), 1);
  assert.equal(e.providers.emails.length, 1);
});

test('TC-201 Generar la clave temporal de 8 caracteres alfanuméricos', async (t) => {
  const e = await env(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const keys = [];
  for (let i = 0; i < 20; i++) {
    const body = { docType: 'DNI', docNumber: String(40113360 + i), names: 'Cajero', surnames: `Prueba ${i}`, email: `caja${i}@dominio.com`, role: 'Cajero' };
    assert.equal((await e.api('POST', '/api/staff/users', { user: admin, body })).status, 201);
    keys.push(temporary(e));
  }
  for (const key of keys) assert.match(key, /^[A-Za-z0-9]{8}$/);
  assert.equal(new Set(keys).size, 20);
});

test('TC-141 Vencer la clave temporal a las 48 horas', async (t) => {
  const e = await env(t, '2026-12-14 08:00');
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const create = (docNumber) => e.api('POST', '/api/staff/users', {
    user: admin, body: { docType: 'DNI', docNumber, names: 'Rita', surnames: 'Vega', email: `r${docNumber}@dominio.com`, role: 'Cajero' },
  });
  await create('40113301');
  const first = temporary(e);
  await create('40113302');
  const second = temporary(e);
  await e.clock.advance(48 * HOUR);
  const onTime = await e.login({ doc: '40113301' }, first, 'TAB-1');
  assert.deepEqual([onTime.status, onTime.body.mustChangePassword], [200, true]);
  await e.clock.advance(MINUTE);
  const late = await e.login({ doc: '40113302' }, second, 'TAB-1');
  assert.equal(late.status, 401);
  assert.equal((await e.api('POST', `/api/staff/users/${e.db.get("SELECT id FROM staff WHERE doc_number = '40113302'").id}/reset-password`, { user: admin })).status, 200);
});

test('TC-142 Reenviar los accesos si falla el correo', async (t) => {
  const e = await env(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  e.providers.emailConfig.failures = 1;
  const created = await e.api('POST', '/api/staff/users', {
    user: admin, body: { docType: 'DNI', docNumber: '40112233', names: 'Juan', surnames: 'Quispe', email: 'juan@dominio.com', role: 'Lavador' },
  });
  assert.deepEqual([created.status, created.body.invitation], [201, 'PENDIENTE_ENVIO']);
  assert.equal(e.providers.emails.length, 0);
  const resent = await e.api('POST', `/api/staff/users/${created.body.id}/resend-invitation`, { user: admin });
  assert.equal(resent.status, 200);
  assert.equal(e.providers.emails.length, 1);
  assert.equal(e.db.get('SELECT invitation i FROM staff WHERE id = ?', created.body.id).i, 'ENVIADA');
});

test('TC-143 Revocar una tablet reconocida', async (t) => {
  const e = await env(t);
  const admin = await e.staff('Administrador', { device: 'TAB-2' });
  const juan = await e.staff('Lavador', { doc: '40112233', device: 'TAB-1' });
  const t1 = juan.token;
  assert.equal((await e.api('GET', '/api/staff/my-attentions', { token: t1, device: 'TAB-1' })).status, 200);
  assert.equal((await e.api('POST', '/api/staff/devices/revoke', { user: admin, body: { id: 'TAB-1' } })).status, 200);
  const old = await e.api('GET', '/api/staff/my-attentions', { token: t1, device: 'TAB-1' });
  assert.equal(old.status, 401);
  const sessions = e.count('sessions');
  assert.equal((await staffLogin(e, juan)).status, 403);
  assert.equal(e.count('sessions'), sessions, 'no se crea sesión');
});

test('TC-202 Mantener el bloqueo del trabajador pasada 1 hora', async (t) => {
  const e = await env(t, '2026-12-15 08:00');
  const cashier = await e.staff('Cajero', { doc: '40112267' });
  for (let i = 0; i < 3; i++) await staffLogin(e, cashier, 'Caja@99');
  e.clock.set('2026-12-15 09:00');
  await e.clock.advance(1000);
  assert.deepEqual((await staffLogin(e, cashier)).body.message, LOCKED);
  e.clock.set('2026-12-18 08:00');
  const r = await staffLogin(e, cashier);
  assert.deepEqual([r.status, r.body.message], [423, LOCKED]);
});

test('TC-204 Permitir el inicio de sesión de un cliente desde un dispositivo no reconocido', async (t) => {
  const e = await env(t);
  await e.client({ login: false });
  for (const device of ['CELULAR-ANA', 'PC-OFICINA']) {
    const r = await e.api('POST', '/api/client/login', { device, body: { docType: 'DNI', docNumber: '45678912', password: PASSWORD } });
    assert.equal(r.status, 200, device);
    assert.ok(r.body.token);
  }
});

test('TC-205 Bloquear el ingreso de recepcionista, cajero y administrador desde una tablet no reconocida', async (t) => {
  const e = await env(t);
  const users = [await e.staff('Recepcionista', { doc: '40112277' }), await e.staff('Cajero', { doc: '40112288' }), await e.staff('Administrador', { doc: '40112299' })];
  const sessions = e.count('sessions');
  for (const user of users) assert.equal((await staffLogin(e, user, user.password, 'T-99')).status, 403, user.role);
  assert.equal(e.count('sessions'), sessions);
  assert.equal((await staffLogin(e, users[2], users[2].password, 'TAB-1')).status, 200);
});
