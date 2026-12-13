// HU-04: Atención de lavados (lavador)
import { test } from 'node:test';
import { env, assert, DATE } from './helpers.js';
import { uiTest } from './ui.js';
import { staffLogin } from './browser.js';

async function setup(t) {
  const e = await env(t);
  const { juan, luis } = await e.washers();
  const reception = await e.staff('Recepcionista', { device: 'TAB-2' });
  const client = await e.client();
  const attend = (state, options = {}) => e.attend(state, { client, washer: juan, reception, ...options });
  return { e, juan, luis, client, reception, attend };
}
const history = (e, id) => e.db.all('SELECT status FROM history WHERE reservation_id = ? ORDER BY id', id).map((h) => h.status);
const onDay = (e) => e.clock.set(`${DATE} 10:00`);
const li = (id, rest = '') => `#washing li[data-id="${id}"] ${rest}`.trim();

uiTest('TC-041 Mostrar solo las atenciones asignadas', async (t, browser) => {
  const { e, juan, luis, attend } = await setup(t);
  const mine = await attend('En espera', { vehicle: 'SUV', pack: 'Completo' });
  await attend('En espera', { washer: luis, hour: 11, client: await e.client({ doc: '70000001' }) });
  onDay(e);
  const page = await staffLogin(e, browser, juan);
  await page.see(li(mine.id), 'SUV · Completo');
  assert.equal(await page.eval("document.querySelectorAll('#washing li[data-id]').length"), 1);
  assert.ok(!(await page.text('#washing')).includes('Sedán · Básico'));
});

test('TC-042 Bloquear el ingreso desde un dispositivo no reconocido', async (t) => {
  const { e, juan } = await setup(t);
  const r = await e.login(juan, juan.password, 'CELULAR-AJENO');
  assert.equal(r.status, 403);
  assert.equal(r.body.token, undefined);
});

test('TC-043 Avanzar en la secuencia completa', async (t) => {
  const { e, juan, attend } = await setup(t);
  const r = await attend('En espera');
  for (const status of ['En lavado', 'En secado', 'Listo para recoger']) {
    const res = await e.move(juan, r.id, status);
    assert.equal(res.status, 200);
    assert.equal(res.body.message, 'Se guardó correctamente');
  }
});

test('TC-044 Rechazar saltos, retrocesos y cierre manual', async (t) => {
  const { e, juan, client, attend } = await setup(t);
  const cashier = await e.staff('Cajero');
  const state = {
    'En espera': (await attend('En espera', { hour: 9 })).id,
    'En lavado': (await attend('En lavado', { hour: 10 })).id,
    'En secado': (await attend('En secado', { hour: 11, client: await e.client({ doc: '70000001' }) })).id,
    'Listo para recoger': (await attend('Listo para recoger', { hour: 12, client: await e.client({ doc: '70000002' }) })).id,
    'Cerrado': (await attend('Listo para recoger', { hour: 15, client: await e.client({ doc: '70000003' }) })).id,
  };
  assert.equal((await e.pay(cashier, state.Cerrado, 15)).status, 201);
  const noShow = await e.booked(await e.client({ doc: '70000004' }), juan, { hour: 16 });
  e.clock.set(`${DATE} 16:11`);
  state['No asistió'] = noShow.id;

  for (const [from, to, expected] of [
    ['En espera', 'En secado', 409], ['En lavado', 'Listo para recoger', 409], ['En secado', 'En lavado', 409],
    ['Listo para recoger', 'Cerrado', 403], ['Cerrado', 'En lavado', 409], ['No asistió', 'En lavado', 409],
  ]) {
    const before = e.attention(state[from])?.status;
    assert.equal((await e.move(juan, state[from], to)).status, expected, `${from} -> ${to}`);
    assert.equal(e.attention(state[from])?.status, before);
  }
  assert.equal(e.reservation(state['No asistió']).status, 'no_asistio');
});

test('TC-045 Impedir modificar atención ajena', async (t) => {
  const { e, juan, luis, attend } = await setup(t);
  const r = await attend('En espera', { washer: luis });
  assert.equal((await e.move(juan, r.id, 'En lavado')).status, 403);
  assert.equal(e.attention(r.id).status, 'En espera');
});

uiTest('TC-046 No persistir un estado sin Guardar', async (t, browser) => {
  const { e, juan, attend } = await setup(t);
  const r = await attend('En espera');
  onDay(e);
  const page = await staffLogin(e, browser, juan);
  await page.fill({ [li(r.id, 'select')]: 'En lavado' });
  await page.reload(); // salir sin guardar y reabrir
  await page.see(li(r.id, '.status'), 'En espera');
  assert.equal(e.attention(r.id).status, 'En espera');
});

uiTest('TC-047 Aplicar una vez el doble toque en Guardar', async (t, browser) => {
  const { e, juan, attend } = await setup(t);
  const r = await attend('En espera');
  onDay(e);
  const page = await staffLogin(e, browser, juan);
  await page.waitFor(`!!document.querySelector('${li(r.id, '.save')}')`);
  await page.eval(`const b = document.querySelector('${li(r.id, '.save')}'); b.click(); b.click(); true`);
  await page.see('#message', 'Se guardó correctamente');
  await page.see(li(r.id, '.status'), 'En lavado');
  assert.deepEqual(history(e, r.id), ['En espera', 'En lavado']);
});

uiTest('TC-048 Sincronizar estados guardados sin conexión', async (t, browser) => {
  const { e, juan, attend } = await setup(t);
  const r = await attend('En espera');
  onDay(e);
  const page = await staffLogin(e, browser, juan);
  await page.see(li(r.id, '.status'), 'En espera');
  await e.offline();
  await page.click(li(r.id, '.save'));
  await page.see(li(r.id, '.status'), 'En lavado');
  await page.click(li(r.id, '.save'));
  await page.see(li(r.id, '.status'), 'En secado');
  await page.reload(); // cerrar y reabrir sin red
  await page.see('#queue', '2 cambio(s)');
  await page.see(li(r.id, '.status'), 'En secado');
  await e.online();
  await page.waitFor("document.querySelector('#queue').hidden");
  assert.equal(e.attention(r.id).status, 'En secado');
  assert.deepEqual(history(e, r.id), ['En espera', 'En lavado', 'En secado']);
});
