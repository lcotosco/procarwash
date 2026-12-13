// HU-08: Alta y bajas de usuarios y roles
import { test } from 'node:test';
import { env, assert, DATE, STAFF_PASSWORD } from './helpers.js';
import { uiTest } from './ui.js';
import { staffLogin } from './browser.js';

const NEW_WORKER = {
  docType: 'DNI', docNumber: '40112233', names: 'Juan', surnames: 'Quispe', email: 'juan.quispe@dominio.com', role: 'Lavador',
};
const REASSIGNED = 'Tu reserva fue reasignada a otro lavador.';
const CANCELLED = 'Tu reserva fue cancelada por falta de lavador disponible.';

async function setup(t, start) {
  const e = await env(t, start);
  const admin = await e.staff('Administrador', { doc: '40000001' });
  const second = await e.staff('Administrador', { doc: '40000002', device: 'TAB-2' });
  const create = (changes = {}, user = admin) => e.api('POST', '/api/staff/users', { user, body: { ...NEW_WORKER, ...changes } });
  const action = (target, name, user = admin) => e.api('POST', `/api/staff/users/${target.id}/${name}`, { user });
  return { e, admin, second, create, action };
}
const status = (e, id) => e.db.get('SELECT status FROM staff WHERE id = ?', id).status;
const temporary = (e) => e.providers.emails.at(-1).text.match(/Clave temporal: (\S+)/)[1];
const newPassword = (e, user, password) => e.api('POST', '/api/staff/password', { user, body: { password } });
const cashierList = (e, user) => e.api('GET', '/api/staff/cashier', { user });
const notices = (e) => ({ sms: e.providers.sms.map((m) => m.message), push: e.providers.push.map((m) => m.message) });

uiTest('TC-081 Registrar un lavador', async (t, browser) => {
  const { e, admin } = await setup(t);
  const page = await staffLogin(e, browser, admin);
  await page.click('[data-view=users]');
  await page.fill(Object.fromEntries(Object.entries(NEW_WORKER).map(([k, v]) => [`#user-form [name=${k}]`, v])));
  await page.click('#user-form button');
  await page.see('#users', 'Juan Quispe');
  const row = e.db.get("SELECT * FROM staff WHERE doc_number = '40112233'");
  assert.deepEqual([row.status, row.role], ['Activo', 'Lavador']);
  assert.equal(e.providers.emails.length, 1);
  assert.match(e.providers.emails[0].text, /Usuario: 40112233 /);
  assert.equal(temporary(e).length, 8);
});

test('TC-082 Rechazar alta con cero o dos roles', async (t) => {
  const { e, create } = await setup(t);
  for (const roles of [[], ['Cajero', 'Lavador']]) {
    assert.equal((await create({ docNumber: '40112244', role: undefined, roles })).status, 422);
  }
  assert.equal(e.count('staff'), 2);
});

test('TC-083 Rechazar documento o correo inválidos', async (t) => {
  const { e, create } = await setup(t);
  for (const changes of [{ docNumber: '4011223' }, { docType: 'CE', docNumber: '00123456' }, { email: 'juan@' }]) {
    assert.equal((await create(changes)).status, 422, JSON.stringify(changes));
  }
  assert.equal(e.count('staff'), 2);
});

test('TC-084 Rechazar trabajador duplicado', async (t) => {
  const { create } = await setup(t);
  assert.equal((await create()).status, 201);
  const r = await create({ role: 'Cajero' });
  assert.deepEqual([r.status, r.body.message], [409, 'Usuario se encuentra registrado']);
});

uiTest('TC-085 Denegar la gestión de usuarios a otros roles', async (t, browser) => {
  const { e, create, action } = await setup(t);
  const active = await e.staff('Cajero');
  const inactive = await e.staff('Lavador', { status: 'Inactivo' });
  const roles = [await e.staff('Cajero'), await e.staff('Lavador'), await e.staff('Recepcionista')];
  const snapshot = () => e.db.all('SELECT * FROM staff');
  const before = snapshot();
  for (const user of roles) {
    const results = [
      await create({ docNumber: '40112255' }, user),
      await action(active, 'deactivate', user),
      await action(inactive, 'reactivate', user),
      await action(active, 'reset-password', user),
    ];
    assert.deepEqual(results.map((r) => r.status), [403, 403, 403, 403], user.role);
    const page = await staffLogin(e, browser, user);
    assert.ok(!(await page.text('#menu')).includes('Usuarios'));
  }
  assert.deepEqual(snapshot(), before);
});

uiTest('TC-086 Cambiar la clave temporal en el primer ingreso', async (t, browser) => {
  const { e, create } = await setup(t);
  await create({ role: 'Cajero' });
  const page = await staffLogin(e, browser, { doc: '40112233', password: temporary(e), device: 'TAB-1' });
  await page.fill({ '#password-form [name=password]': 'Caja@26' });
  await page.click('#password-form button');
  await page.see('#message', 'Contraseña actualizada');
  assert.equal((await e.login({ doc: '40112233', device: 'TAB-1' }, 'Caja@26')).body.mustChangePassword, false);
});

test('TC-087 Bloquear funciones sin cambiar la clave temporal', async (t) => {
  const { e } = await setup(t);
  const cashier = await e.staff('Cajero', { doc: '40112266', mustChange: true });
  const r = await cashierList(e, cashier);
  assert.deepEqual([r.status, r.body.code], [403, 'PASSWORD_CHANGE_REQUIRED']);
});

test('TC-088 Rechazar clave nueva fuera de la política', async (t) => {
  const { e } = await setup(t);
  const cashier = await e.staff('Cajero', { mustChange: true });
  for (const password of ['La@26', 'Lava@2026', 'Lava2026']) {
    assert.equal((await newPassword(e, cashier, password)).status, 422, password);
  }
  assert.equal((await cashierList(e, cashier)).status, 403);
});

test('TC-089 Restablecer clave por el administrador', async (t) => {
  const { e, action } = await setup(t);
  const worker = await e.staff('Recepcionista', { doc: '40112277' });
  assert.equal((await action(worker, 'reset-password')).status, 200);
  assert.equal((await e.login(worker, STAFF_PASSWORD)).status, 401);
  const r = await e.login(worker, temporary(e));
  assert.deepEqual([r.status, r.body.mustChangePassword], [200, true]);
});

test('TC-090 Impedir autorrecuperación a trabajadores', async (t) => {
  const { e } = await setup(t);
  await e.staff('Recepcionista', { email: 'recep@dominio.com' });
  const r = await e.api('POST', '/api/client/recover', { body: { email: 'recep@dominio.com' } });
  assert.equal(r.body.message, 'Si el correo está registrado, recibirás un enlace');
  assert.equal(e.providers.emails.length, 0);
});

test('TC-091 Permitir baja con 3 administradores', async (t) => {
  const { e, action } = await setup(t);
  const third = await e.staff('Administrador', { doc: '40112288' });
  assert.equal((await action(third, 'deactivate')).status, 200);
  assert.equal(e.count('staff', "role = 'Administrador' AND status = 'Activo'"), 2);
});

test('TC-092 Impedir quedar con menos de 2 administradores', async (t) => {
  const { e, second, action } = await setup(t);
  assert.equal((await action(second, 'deactivate')).status, 409);
  assert.equal(status(e, second.id), 'Activo');
});

test('TC-093 Mantener 2 administradores ante bajas simultáneas', async (t) => {
  const { e, second, action } = await setup(t);
  const third = await e.staff('Administrador');
  const results = await Promise.all([action(second, 'deactivate'), action(third, 'deactivate')]);
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 409]);
  assert.equal(e.count('staff', "role = 'Administrador' AND status = 'Activo'"), 2);
});

test('TC-094 Revocar la sesión al dar de baja', async (t) => {
  const { e, action } = await setup(t);
  const cashier = await e.staff('Cajero', { doc: '40112266' });
  assert.equal((await cashierList(e, cashier)).status, 200);
  await action(cashier, 'deactivate');
  assert.equal((await cashierList(e, cashier)).status, 401);
  assert.equal((await e.login(cashier)).status, 401);
});

test('TC-095 Reactivar un usuario inactivo', async (t) => {
  const { e, action } = await setup(t);
  const cashier = await e.staff('Cajero', { doc: '40112266' });
  await action(cashier, 'deactivate');
  assert.equal((await action(cashier, 'reactivate')).status, 200);
  assert.equal((await e.login(cashier, STAFF_PASSWORD)).status, 401);
  const r = await e.login(cashier, temporary(e));
  assert.deepEqual([r.status, r.body.mustChangePassword], [200, true]);
});

/** Juan con una reserva futura a las 10:00 y Luis como posible reemplazo. */
async function futureReservation(t, { luisFree }) {
  const s = await setup(t);
  s.juan = await s.e.staff('Lavador', { names: 'Juan', surnames: 'Quispe' });
  s.luis = await s.e.staff('Lavador', { names: 'Luis', surnames: 'Rojas' });
  s.client = await s.e.client({ push: true });
  s.r = await s.e.booked(s.client, s.juan);
  if (!luisFree) await s.e.booked(await s.e.client({ doc: '70000001' }), s.luis);
  return s;
}

test('TC-096 Reasignar la reserva a un lavador libre', async (t) => {
  const { e, juan, luis, r, action } = await futureReservation(t, { luisFree: true });
  assert.equal((await action(juan, 'deactivate')).status, 200);
  assert.equal(e.reservation(r.id).washer_id, luis.id);
  assert.deepEqual(notices(e), { sms: [REASSIGNED], push: [REASSIGNED] });
});

test('TC-097 Cancelar la reserva sin lavador libre', async (t) => {
  const { e, juan, r, action } = await futureReservation(t, { luisFree: false });
  assert.equal((await action(juan, 'deactivate')).status, 200);
  assert.equal(e.reservation(r.id).status, 'cancelada');
  assert.equal(e.db.get('SELECT status FROM qr WHERE token = ?', r.qr).status, 'invalidado');
  assert.deepEqual(notices(e), { sms: [CANCELLED], push: [CANCELLED] });
});

test('TC-108 Bloquear la baja solo con autos pendientes', async (t) => {
  const { e, action } = await setup(t);
  const { juan, luis, pedro } = await e.washers();
  const mario = await e.staff('Lavador', { names: 'Mario', surnames: 'Torres' });
  const reception = await e.staff('Recepcionista');
  const attend = async (state, washer, hour, doc) =>
    e.attend(state, { client: await e.client({ doc }), washer, reception, hour });
  const cars = [
    await attend('En lavado', juan, 9, '70000001'), await attend('En secado', pedro, 10, '70000002'),
    await attend('En espera', luis, 11, '70000003'), await attend('Listo para recoger', mario, 12, '70000004'),
  ];
  const future = await e.booked(await e.client({ doc: '70000005', push: true }), juan, { date: '2026-12-16' });
  const before = [e.reservation(future.id), cars.map((c) => e.attention(c.id))];
  for (const washer of [juan, pedro, luis]) {
    const r = await action(washer, 'deactivate');
    assert.deepEqual([r.status, r.body.message], [409, 'Lavador con asignación en curso y/o pendiente']);
    assert.equal(status(e, washer.id), 'Activo');
    assert.equal((await e.api('GET', '/api/staff/my-attentions', { user: washer })).status, 200);
  }
  assert.deepEqual([e.reservation(future.id), cars.map((c) => e.attention(c.id))], before);
  assert.deepEqual(notices(e), { sms: notices(e).sms.filter((m) => m !== REASSIGNED && m !== CANCELLED), push: [] });
  assert.equal((await action(mario, 'deactivate')).status, 200);
  assert.equal(status(e, mario.id), 'Inactivo');
  assert.equal(e.reservation(cars[3].id).washer_id, mario.id);
});

test('TC-112 Aceptar clave de trabajador de 6 y de 8 caracteres', async (t) => {
  const { e } = await setup(t);
  for (const password of ['Lav@26', 'Caja@202']) {
    const worker = await e.staff('Cajero', { mustChange: true });
    const r = await newPassword(e, worker, password);
    assert.deepEqual([r.status, r.body.message], [200, 'Contraseña actualizada']);
  }
});

test('TC-121 Reasignar y cancelar varias reservas en una sola baja', async (t) => {
  const { e, juan, luis, r, client, action } = await futureReservation(t, { luisFree: true });
  const other = await e.client({ doc: '70000002', push: true });
  const later = await e.booked(other, juan, { hour: 11 });
  await e.booked(await e.client({ doc: '70000003' }), luis, { hour: 11 });
  assert.equal((await action(juan, 'deactivate')).status, 200);
  assert.equal(e.reservation(r.id).washer_id, luis.id);
  assert.equal(e.reservation(later.id).status, 'cancelada');
  assert.equal(e.db.get('SELECT status FROM qr WHERE token = ?', later.qr).status, 'invalidado');
  for (const [target, message] of [[client, REASSIGNED], [other, CANCELLED]]) {
    for (const channel of ['sms', 'push']) {
      assert.equal(e.count('notifications', `client_id = ${target.id} AND channel = '${channel}' AND message = '${message}'`), 1);
    }
  }
});

test('TC-122 Conservar el QR de una reserva reasignada', async (t) => {
  const { e, juan, luis, r, action } = await futureReservation(t, { luisFree: true });
  await action(juan, 'deactivate');
  const reception = await e.staff('Recepcionista');
  e.clock.set(`${DATE} 10:00`);
  const scan = await e.scan(reception, r.qr);
  assert.equal(scan.status, 200);
  assert.equal((await e.intake(reception, scan.body)).status, 201);
  const attention = await e.api('GET', `/api/staff/attentions/${r.id}`, { user: reception });
  assert.equal(attention.body.washerId, luis.id);
});
