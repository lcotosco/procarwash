import { $, $$, api, esc, money, newKey, say, onSubmit } from './common.js';
import { enqueue, flush, pending } from './offline.js';

const VIEWS = {
  reception: { label: 'Recepción', roles: ['Recepcionista', 'Administrador'] },
  washing: { label: 'Lavado', roles: ['Lavador'], load: loadWashing },
  cashier: { label: 'Caja', roles: ['Cajero', 'Administrador'], load: loadCashier },
  report: { label: 'Reporte', roles: ['Administrador'] },
  users: { label: 'Usuarios', roles: ['Administrador'], load: loadUsers },
};
const FLOW = ['En espera', 'En lavado', 'En secado', 'Listo para recoger'];

let session = JSON.parse(localStorage.getItem('staffSession') ?? 'null');
let scanned = null; // solo en memoria: al cerrar la app, el ingreso no guardado se pierde
let current = null;

const call = (method, path, body, key) => api(method, `/api/staff${path}`, { body, key, token: session?.token, device: session?.device });
const save = () => localStorage.setItem('staffSession', JSON.stringify(session));

function panel(name) {
  $$('main > section').forEach((s) => { s.hidden = s.id !== `view-${name}`; });
}

function end(message) {
  localStorage.removeItem('staffSession');
  session = null;
  $('#menu').innerHTML = '';
  $('#logout').hidden = true;
  panel('login');
  if (message) say(message, true);
}

async function open(name) {
  current = name;
  say('');
  panel(name);
  $$('#menu button').forEach((b) => b.classList.toggle('active', b.dataset.view === name));
  try {
    await VIEWS[name].load?.();
  } catch (error) {
    if (error.status === 401) return end('La sesión terminó');
    say(error.message, true);
  }
}

/** Muestra únicamente las opciones del rol. */
function enter() {
  $('#logout').hidden = false;
  if (session.mustChangePassword) return panel('password');
  const allowed = Object.entries(VIEWS).filter(([, v]) => v.roles.includes(session.role));
  $('#menu').innerHTML = allowed.map(([name, v]) => `<button type="button" data-view="${name}">${v.label}</button>`).join('');
  return open(allowed[0][0]);
}

$('#menu').addEventListener('click', (e) => e.target.dataset.view && open(e.target.dataset.view));
$('#logout').addEventListener('click', () => end());

$('#login-form').elements.device.value = localStorage.getItem('deviceId') ?? '';
onSubmit('#login-form', async ({ username, password, device }, form) => {
  const result = await api('POST', '/api/staff/login', { body: { username, password }, device });
  localStorage.setItem('deviceId', device);
  session = { ...result, username, device };
  save();
  form.elements.password.value = '';
  await enter();
  sync();
});

onSubmit('#password-form', async (data, form) => {
  const { message } = await call('POST', '/password', data);
  session.mustChangePassword = false;
  save();
  form.reset();
  await enter();
  say(message);
});

// ---- Cola sin conexión ----
async function showQueue() {
  const count = (await pending()).filter((o) => o.username === session?.username).length;
  $('#queue').hidden = !count;
  $('#queue').textContent = `${count} cambio(s) pendiente(s) de sincronizar`;
}

async function sync() {
  const results = await flush(() => session, async (done) => {
    for (const r of done.values()) {
      if (r.ok) say(r.data.message ?? `Ingreso guardado: ${r.data.status}`);
      else say(r.error.message, true);
    }
    if (current === 'washing') await loadWashing().catch(() => {});
  });
  await showQueue();
  return results;
}
setInterval(async () => { if ((await pending()).length) sync(); }, 1500);
addEventListener('online', sync);

async function submit(op) {
  await enqueue({ ...op, username: session.username });
  const results = await sync();
  if (!results.has(op.id) && (await pending()).some((o) => o.id === op.id)) {
    say('Sin conexión: se guardará automáticamente al recuperar la red');
  }
}

// ---- Recepción ----
async function scan(qr) {
  const result = await call('POST', '/scan', { qr });
  scanned = { ...result, key: newKey() };
  const form = $('#intake-form');
  form.reset();
  $('#no-damage').hidden = false;
  $('#intake-title').textContent = `Reserva #${result.id}: ${result.vehicle} · ${result.package}`;
  form.hidden = false;
}
onSubmit('#scan-form', async ({ qr }, form) => {
  $('#intake-form').hidden = true;
  await scan(qr.trim());
  form.reset();
});

if ('BarcodeDetector' in window) {
  $('#camera').hidden = false;
  $('#camera').addEventListener('click', async () => {
    const video = $('#video');
    try {
      const media = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      video.srcObject = media;
      video.hidden = false;
      await video.play();
      const detector = new BarcodeDetector({ formats: ['qr_code'] });
      let found;
      while (!found && current === 'reception') {
        found = (await detector.detect(video))[0]?.rawValue;
        await new Promise((r) => setTimeout(r, 200));
      }
      media.getTracks().forEach((t) => t.stop());
      video.hidden = true;
      if (found) await scan(found);
    } catch (error) {
      say(error.message, true);
    }
  });
}

$('#intake-form').elements.photos.addEventListener('change', (e) => { $('#no-damage').hidden = e.target.files.length > 0; });

const toBase64 = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result.slice(reader.result.indexOf(',') + 1));
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(file);
});

onSubmit('#intake-form', async ({ plate, note }, form) => {
  if (!scanned) return;
  const target = scanned;
  const files = [...form.elements.photos.files];
  const fail = (message, field) => { throw Object.assign(new Error(message), { field }); };
  if (!plate.trim()) fail('Para continuar, debe ingresar placa del automóvil', 'plate');
  if (!/^[A-Z0-9]{3}-[A-Z0-9]{3}$/i.test(plate.trim())) fail('La placa debe tener el formato XXX-XXX', 'plate');
  if (files.length > 3) fail('Máximo 3 fotografías', 'photos');
  if (files.some((f) => !['image/jpeg', 'image/png'].includes(f.type))) fail('Solo se admiten fotografías JPEG o PNG', 'photos');
  if (files.some((f) => f.size > 10_485_760)) fail('La fotografía supera los 10 MB', 'photos');
  const photos = await Promise.all(files.map(async (f) => ({ data: await toBase64(f) })));
  await submit({
    id: `intake:${target.id}`, key: target.key, path: `/api/staff/attentions/${target.id}/intake`,
    body: { ticket: target.ticket, plate, note, photos },
  });
  if (scanned === target) {
    scanned = null;
    form.hidden = true;
  }
});

// ---- Lavado ----
async function loadWashing() {
  const cacheKey = `washing:${session.username}`;
  let list;
  try {
    list = (await call('GET', '/my-attentions')).attentions;
    localStorage.setItem(cacheKey, JSON.stringify(list));
  } catch (error) {
    if (!error.offline) throw error;
    list = JSON.parse(localStorage.getItem(cacheKey) ?? '[]');
  }
  // Los cambios en cola se muestran como estado local.
  for (const op of await pending()) {
    const item = op.username === session.username && list.find((a) => op.path === `/api/staff/attentions/${a.id}/status`);
    if (item) item.status = op.body.status;
  }
  $('#washing').innerHTML = list.map((a) => {
    const next = FLOW[FLOW.indexOf(a.status) + 1];
    return `<li data-id="${a.id}">
      <strong>${esc(a.plate)}</strong> <span class="status">${esc(a.status)}</span>
      <p>${esc(a.vehicle)} · ${esc(a.package)} · ${String(a.hour).padStart(2, '0')}:00</p>
      ${next && a.status !== 'Cerrado' ? `<label>Nuevo estado<select>
        ${FLOW.slice(1).map((s) => `<option ${s === next ? 'selected' : 'disabled'}>${s}</option>`).join('')}
      </select></label><button type="button" class="save">Guardar</button>` : ''}
    </li>`;
  }).join('') || '<li>No tiene atenciones asignadas.</li>';
}

$('#washing').addEventListener('click', async (event) => {
  if (!event.target.classList.contains('save')) return;
  const item = event.target.closest('li');
  const { id } = item.dataset;
  const status = $('select', item).value;
  await submit({
    id: `status:${id}:${status}`, key: `${id}-${status}-${session.username}`,
    path: `/api/staff/attentions/${id}/status`, body: { status },
  });
  await loadWashing();
});

// ---- Caja ----
let cashierList = [];
let payment = null;

async function loadCashier() {
  cashierList = (await call('GET', '/cashier')).attentions;
  $('#cashier').innerHTML = cashierList.map((a) => `
    <li data-id="${a.id}">
      <strong>${esc(a.plate)}</strong> <span class="status">${esc(a.status)}</span> <span class="status">${a.payment}</span>
      <p>${esc(a.client)} · ${esc(a.vehicle)} · ${esc(a.package)}</p>
      <p class="total">${money(a.total)}</p>
      ${a.status === 'Listo para recoger' ? '<label>Efectivo recibido<input type="number" step="0.10" min="0"></label><button type="button" class="pay">Pagar</button>' : ''}
    </li>`).join('') || '<li>No hay atenciones por cobrar.</li>';
}

$('#cashier').addEventListener('click', (event) => {
  if (!event.target.classList.contains('pay')) return;
  const item = event.target.closest('li');
  const attention = cashierList.find((a) => a.id === Number(item.dataset.id));
  const received = Number($('input', item).value);
  if (!(received >= attention.total)) return say('El efectivo recibido no cubre el total', true);
  say('');
  payment = { id: attention.id, received };
  $('#pay-total').textContent = money(attention.total);
  $('#pay-received').textContent = money(received);
  $('#pay-change').textContent = money((Math.round(received * 100) - attention.total * 100) / 100);
  $('#pay-dialog').showModal();
});
$('#pay-cancel').addEventListener('click', () => $('#pay-dialog').close());
$('#pay-confirm').addEventListener('click', async () => {
  if (!payment) return;
  const data = payment;
  payment = null;
  try {
    const result = await call('POST', '/payments', data);
    const r = result.receipt;
    $('#receipt').innerHTML = `<h3>Boleta ${esc(r.number)}</h3><p>${esc(r.date)} · ${esc(r.plate)}</p><p>${esc(r.service)}</p>
      <p>Total ${money(result.total)} · Recibido ${money(result.received)} · Vuelto ${money(result.change)}</p><p>${result.payment}</p>`;
    $('#receipt').hidden = false;
    say('Pago registrado');
  } catch (error) {
    say(error.message, true);
  }
  $('#pay-dialog').close();
  await loadCashier();
});

// ---- Reporte ----
const table = (title, head, rows) => `<h3>${title}</h3><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
  <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

onSubmit('#report-form', async ({ from, to }) => {
  $('#report').innerHTML = '';
  const r = await call('GET', `/report?from=${from}&to=${to}`);
  $('#report').innerHTML = `
    <p>Total en efectivo: <strong>${money(r.totalCash)}</strong> · Comisiones: <strong>${money(r.totalCommission)}</strong> · Hora de corte: ${esc(r.cutoff)}</p>
    ${table('Por paquete', ['Paquete', 'Total'], Object.entries(r.byPackage).map(([k, v]) => [k, money(v)]))}
    ${table('Por día', ['Fecha', 'Total'], r.byDay.map((d) => [d.date, money(d.total)]))}
    ${table('Por lavador', ['Lavador', 'Estado', 'Ventas', 'Comisión'], r.byWasher.map((w) => [w.name, w.status, money(w.sales), money(w.commission)]))}`;
});

// ---- Usuarios ----
async function loadUsers() {
  const { users } = await call('GET', '/users');
  $('#users').innerHTML = users.map((u) => `
    <li data-id="${u.id}">
      <strong>${esc(u.names)} ${esc(u.surnames)}</strong> <span class="status">${u.status}</span>
      <p>${esc(u.docType)} ${esc(u.docNumber)} · ${u.role} · ${esc(u.email)}</p>
      ${u.status === 'Activo'
        ? '<button type="button" data-action="deactivate">Dar de baja</button> <button type="button" data-action="reset-password">Restablecer clave</button>'
        : '<button type="button" data-action="reactivate">Reactivar</button>'}
    </li>`).join('');
}

onSubmit('#user-form', async (data, form) => {
  await call('POST', '/users', data);
  form.reset();
  await loadUsers();
  say('Usuario registrado. Los accesos se enviaron por correo.');
});

$('#users').addEventListener('click', async (event) => {
  const { action } = event.target.dataset;
  if (!action) return;
  const { id } = event.target.closest('li').dataset;
  try {
    const result = await call('POST', `/users/${id}/${action}`);
    say(result.message ?? `Usuario ${result.status}`);
    await loadUsers();
  } catch (error) {
    if (error.status === 401) return end('La sesión terminó');
    say(error.message, true);
  }
});

navigator.serviceWorker?.register('sw.js');
if (session) { enter(); sync(); } else panel('login');
