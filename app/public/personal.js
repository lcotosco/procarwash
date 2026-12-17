import { $, $$, api, esc, money, newKey, say, onSubmit, ask, busy, withTimeout } from './common.js';
import { enqueue, flush, pending } from './offline.js';

const VIEWS = {
  reception: { label: 'Recepción', roles: ['Recepcionista', 'Administrador'] },
  washing: { label: 'Lavado', roles: ['Lavador'], load: loadWashing },
  cashier: { label: 'Caja', roles: ['Cajero', 'Administrador'], load: loadCashier },
  report: { label: 'Reporte', roles: ['Administrador'] },
  admin: { label: 'Administración', roles: ['Administrador'], load: loadAdmin },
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
async function scan(qr, reservationId) {
  const result = await call('POST', '/scan', reservationId ? { reservationId } : { qr });
  scanned = { ...result, key: newKey() };
  const form = $('#intake-form');
  form.reset();
  $('#no-damage').hidden = false;
  $('#intake-title').textContent = `Reserva #${result.id}: ${result.vehicle} · ${result.package}`;
  form.hidden = false;
  form.scrollIntoView({ block: 'nearest' });
}
onSubmit('#scan-form', async ({ qr }, form) => {
  $('#intake-form').hidden = true;
  await scan(qr.trim());
  form.reset();
});

onSubmit('#search-form', async ({ doc }) => {
  const { reservations } = await call('GET', `/reservations/search?doc=${encodeURIComponent(doc.trim())}`);
  $('#search-results').innerHTML = reservations.map((r) => `<li data-id="${r.id}">
    <strong>${String(r.hour).padStart(2, '0')}:00 · ${esc(r.vehicle)} · ${esc(r.package)}</strong>
    <p>Lavador: ${esc(r.washer)}</p><button type="button" class="pick">Elegir</button></li>`).join('')
    || '<li class="empty">El cliente no tiene reservas disponibles para ingresar.</li>';
});
$('#search-results').addEventListener('click', async (event) => {
  if (!event.target.classList.contains('pick')) return;
  try {
    await scan(null, Number(event.target.closest('li').dataset.id));
    $('#search-results').replaceChildren();
  } catch (error) {
    say(error.message, true);
  }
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

$('#intake-form').elements.photos.addEventListener('change', (e) => {
  $('#no-damage').hidden = e.target.files.length > 0;
  showThumbs([...e.target.files]);
});
function showThumbs(files) {
  $$('#thumbs img').forEach((img) => URL.revokeObjectURL(img.src));
  $('#thumbs').replaceChildren(...files.filter((f) => f.type.startsWith('image/')).slice(0, 3).map((file) => {
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.alt = file.name;
    return img;
  }));
}
const noteCount = () => { $('#note-count').textContent = `${$('#intake-form').elements.note.value.length} / 100`; };
$('#intake-form').elements.note.addEventListener('input', noteCount);
$('#intake-form').addEventListener('reset', () => { showThumbs([]); setTimeout(noteCount); });
// Completa el guion de la placa sin alterar lo que no tenga 6 caracteres.
$('#plate').addEventListener('change', (e) => {
  e.target.value = e.target.value.trim().toUpperCase().replace(/^([A-Z0-9]{3}) ?([A-Z0-9]{3})$/, '$1-$2');
});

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
    if (item) { item.status = op.body.status; item.version = (item.version ?? 1) + 1; }
  }
  $('#washing').innerHTML = list.map((a) => {
    const next = FLOW[FLOW.indexOf(a.status) + 1];
    return `<li data-id="${a.id}" data-version="${a.version ?? ''}">
      <strong class="plate">${esc(a.plate)}</strong> <span class="status" data-status="${esc(a.status)}">${esc(a.status)}</span>
      <div class="progress" role="img" aria-label="Avance del lavado">${FLOW.map((s, i) => `<span class="${a.status === 'Cerrado' || i <= FLOW.indexOf(a.status) ? 'done' : ''}"></span>`).join('')}</div>
      <p>${esc(a.vehicle)} · ${esc(a.package)} · ${String(a.hour).padStart(2, '0')}:00</p>
      ${next && a.status !== 'Cerrado' ? `<label>Nuevo estado<select>
        ${FLOW.slice(1).map((s) => `<option ${s === next ? 'selected' : 'disabled'}>${s}</option>`).join('')}
      </select></label><button type="button" class="save">Guardar</button>` : ''}
    </li>`;
  }).join('') || '<li class="empty">No tiene atenciones asignadas.</li>';
}

$('#washing').addEventListener('click', async (event) => {
  if (!event.target.classList.contains('save')) return;
  const item = event.target.closest('li');
  const { id, version } = item.dataset;
  const status = $('select', item).value;
  await busy(event.target, () => submit({
    id: `status:${id}:${status}`, key: `${id}-${status}-${session.username}`,
    path: `/api/staff/attentions/${id}/status`, body: { status, version: Number(version) || undefined },
  }));
  await loadWashing();
});

// La lista del lavador se actualiza sola cuando recepción confirma un ingreso o el administrador corrige.
setInterval(() => { if (session && current === 'washing' && !document.hidden) loadWashing().catch(() => {}); }, 2000);

// ---- Caja ----
let cashierList = [];
let payment = null;

async function loadCashier() {
  const { plate, hour } = Object.fromEntries(new FormData($('#cashier-filter')));
  const query = new URLSearchParams({ plate: plate.trim(), hour }).toString();
  cashierList = (await call('GET', `/cashier?${query}`)).attentions;
  $('#cashier').innerHTML = cashierList.map((a) => `
    <li data-id="${a.id}">
      <strong class="plate">${esc(a.plate)}</strong> <span class="status" data-status="${esc(a.status)}">${esc(a.status)}</span> <span class="status" data-status="${a.payment}">${a.payment}</span>
      <p>${esc(a.client)} · ${esc(a.vehicle)} · ${esc(a.package)} · ${String(a.hour).padStart(2, '0')}:00</p>
      ${a.unnotified ? '<p class="warn">⚠ Cliente sin notificar <button type="button" class="secondary notified">Avisé al cliente</button></p>' : ''}
      <p class="total">${money(a.total)}</p>
      ${a.status === 'Listo para recoger' ? '<label>Efectivo recibido<input type="number" inputmode="decimal" step="0.10" min="0"></label><p class="change" aria-live="polite"></p><button type="button" class="pay">Pagar</button>' : ''}
    </li>`).join('') || '<li class="empty">No hay atenciones por cobrar.</li>';
}

// Vuelto en vivo mientras se escribe el efectivo.
$('#cashier').addEventListener('input', (event) => {
  const item = event.target.closest('li');
  const { total } = cashierList.find((a) => a.id === Number(item.dataset.id));
  const cents = Math.round(Number(event.target.value) * 100) - Math.round(total * 100);
  $('.change', item).textContent = !event.target.value ? '' : cents >= 0 ? `Vuelto: ${money(cents / 100)}` : `Faltan ${money(-cents / 100)}`;
});

onSubmit('#cashier-filter', () => loadCashier());

$('#cashier').addEventListener('click', async (event) => {
  if (event.target.classList.contains('notified')) {
    try {
      await call('POST', `/attentions/${event.target.closest('li').dataset.id}/notified`);
      await loadCashier();
    } catch (error) {
      say(error.message, true);
    }
    return;
  }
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
    const result = await busy($('#pay-confirm'), () => call('POST', '/payments', data));
    const r = result.receipt;
    $('#receipt').innerHTML = `<h3>Boleta ${esc(r.number)}</h3><p>${esc(r.date)} · ${esc(r.document)} · ${esc(r.plate)}</p><p>${esc(r.service)}</p>
      <p>Total ${money(result.total)} · Recibido ${money(result.received)} · Vuelto ${money(result.change)}</p><p>${result.payment}</p>
      ${result.receiptStatus === 'PENDIENTE_REIMPRESION' ? `<p class="warn">La boleta quedó pendiente de reimpresión.</p><button type="button" class="secondary" id="reprint" data-id="${result.id}">Reimprimir</button>` : ''}`;
    $('#receipt').hidden = false;
    say('Pago registrado');
    $('#receipt').scrollIntoView({ block: 'nearest' });
  } catch (error) {
    say(error.message, true);
  }
  $('#pay-dialog').close();
  await loadCashier();
});

$('#receipt').addEventListener('click', async (event) => {
  if (event.target.id !== 'reprint') return;
  try {
    await call('POST', `/payments/${event.target.dataset.id}/reprint`);
    $('#receipt .warn')?.remove();
    event.target.remove();
    say('Boleta emitida');
  } catch (error) {
    say(error.message, true);
  }
});

// ---- Reporte ----
const table = (title, head, rows) => `<h3>${title}</h3><div class="table-wrap"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
  <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

onSubmit('#report-form', async ({ from, to }) => {
  $('#report').innerHTML = '';
  const r = await withTimeout(() => call('GET', `/report?from=${from}&to=${to}`));
  $('#report').innerHTML = `
    <p class="card summary">Total en efectivo: <strong>${money(r.totalCash)}</strong> · Comisiones: <strong>${money(r.totalCommission)}</strong> · Hora de corte: ${esc(r.cutoff)}</p>
    ${r.message ? `<p class="empty">${esc(r.message)}</p>` : ''}
    ${table('Por paquete', ['Paquete', 'Total'], Object.entries(r.byPackage).map(([k, v]) => [k, money(v)]))}
    ${table('Por día', ['Fecha', 'Atenciones', 'Total'], r.byDay.map((d) => [d.date, d.attentions ?? '', money(d.total)]))}
    ${table('Por lavador', ['Lavador', 'Estado', 'Atenciones', 'Ventas', 'Comisión'], r.byWasher.map((w) => [w.name, w.status, w.attentions, money(w.sales), money(w.commission)]))}`;
}, { disable: true });

$('#report-form .presets').addEventListener('click', (event) => {
  const { range } = event.target.dataset;
  if (range === undefined) return;
  const form = $('#report-form');
  const day = (ago) => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima' }).format(Date.now() - ago * 86_400_000);
  form.elements.from.value = day(Number(range));
  form.elements.to.value = day(0);
  form.requestSubmit();
});

// ---- Usuarios ----
async function loadUsers() {
  const { users } = await call('GET', '/users');
  $('#users').innerHTML = users.map((u) => `
    <li data-id="${u.id}">
      <strong>${esc(u.names)} ${esc(u.surnames)}</strong> <span class="status" data-status="${u.status}">${u.status}</span>
      <p>${esc(u.docType)} ${esc(u.docNumber)} · ${u.role} · ${esc(u.email)}${u.invitation === 'PENDIENTE_ENVIO' ? ' · Invitación pendiente de envío' : ''}</p>
      ${u.status === 'Activo'
        ? `<div class="actions">${u.invitation === 'PENDIENTE_ENVIO' ? '<button type="button" data-action="resend-invitation">Reenviar accesos</button>' : ''}<button type="button" class="secondary" data-action="reset-password">Restablecer clave</button><button type="button" class="danger" data-action="deactivate">Dar de baja</button></div>`
        : '<div class="actions"><button type="button" data-action="reactivate">Reactivar</button></div>'}
    </li>`).join('');
}

let userKey = newKey();
$('#user-form').addEventListener('input', () => { userKey = newKey(); });
onSubmit('#user-form', async (data, form) => {
  const result = await call('POST', '/users', data, userKey);
  form.reset();
  userKey = newKey();
  await loadUsers();
  say(result.invitation === 'PENDIENTE_ENVIO'
    ? 'Usuario registrado, pero el correo no salió. Usa "Reenviar accesos".'
    : 'Usuario registrado. Los accesos se enviaron por correo.');
}, { disable: true });

$('#users').addEventListener('click', async (event) => {
  const { action } = event.target.dataset;
  if (!action) return;
  const item = event.target.closest('li');
  const { id } = item.dataset;
  const name = $('strong', item).textContent;
  if (action === 'deactivate' && !await ask(`¿Dar de baja a ${name}?`, 'No podrá ingresar y sus reservas pendientes se reasignarán o cancelarán.', 'Dar de baja')) return;
  if (action === 'reset-password' && !await ask(`¿Restablecer la clave de ${name}?`, 'Su clave actual dejará de funcionar.', 'Restablecer')) return;
  try {
    const result = await busy(event.target, () => call('POST', `/users/${id}/${action}`));
    say(result.message ?? (result.status ? `Usuario ${result.status}` : 'Accesos reenviados'));
    await loadUsers();
  } catch (error) {
    if (error.status === 401) return end('La sesión terminó');
    say(error.message, true);
  }
});

// ---- Administración ----
async function loadAdmin() {
  const [noShows, open, incidents, devices] = await Promise.all([
    call('GET', '/no-shows'), call('GET', '/open-attentions'), call('GET', '/incidents'), call('GET', '/devices')]);
  const hour = (h) => `${String(h).padStart(2, '0')}:00`;
  $('#no-shows').innerHTML = noShows.reservations.map((r) => `<li data-id="${r.id}">
    <strong>${esc(r.client)} · ${esc(r.date)} ${hour(r.hour)}</strong><p>${esc(r.vehicle)} · ${esc(r.package)}</p>
    <button type="button" class="secondary" data-act="revert">Revertir "No asistió"</button></li>`).join('') || '<li class="empty">Sin inasistencias recientes.</li>';
  $('#open-attentions').innerHTML = open.attentions.map((a) => `<li data-id="${a.id}">
    <strong class="plate">${esc(a.plate)}</strong> <span class="status" data-status="${esc(a.status)}">${esc(a.status)}</span>
    <p>${hour(a.hour)} · ${esc(a.vehicle)} · ${esc(a.package)}</p>
    <label>Volver a<select>${FLOW.slice(0, FLOW.indexOf(a.status)).map((s) => `<option>${s}</option>`).join('')}</select></label>
    <label>Motivo<input maxlength="100"></label>
    <button type="button" class="secondary" data-act="correct">Corregir estado</button></li>`).join('') || '<li class="empty">No hay atenciones en curso.</li>';
  $('#incidents').innerHTML = incidents.incidents.map((i) => `<li>${esc(i.reason)}</li>`).join('');
  $('#devices').innerHTML = devices.devices.map((d) => `<li data-device="${esc(d.id)}"><strong>${esc(d.id)}</strong>
    <button type="button" class="danger" data-act="revoke">Revocar</button></li>`).join('');
}
const adminAction = (handler) => async (event) => {
  if (!event.target.dataset.act) return;
  try {
    await handler(event.target.dataset.act, event.target.closest('li'));
    await loadAdmin();
  } catch (error) {
    say(error.message, true);
  }
};
$('#no-shows').addEventListener('click', adminAction(async (act, li) => {
  const r = await call('POST', `/reservations/${li.dataset.id}/revert-no-show`);
  say(`Reserva reactivada: puede escanearse hasta ${r.scanUntil}`);
}));
$('#open-attentions').addEventListener('click', adminAction(async (act, li) => {
  await call('POST', `/attentions/${li.dataset.id}/correct`, { status: $('select', li).value, reason: $('input', li).value });
  say('Atención corregida. El cliente fue notificado.');
}));
$('#devices').addEventListener('click', adminAction(async (act, li) => {
  if (!await ask(`¿Revocar la tablet ${li.dataset.device}?`, 'Se cerrarán sus sesiones al instante.', 'Revocar')) return;
  await call('POST', '/devices/revoke', { id: li.dataset.device });
}));
onSubmit('#incident-form', async ({ reason }, form) => {
  await call('POST', '/incidents', { reason });
  form.reset();
  say('Incidencia registrada');
  await loadAdmin();
});
onSubmit('#device-form', async ({ id }, form) => {
  await call('POST', '/devices', { id: id.trim().toUpperCase() });
  form.reset();
  say('Tablet registrada');
  await loadAdmin();
});

navigator.serviceWorker?.register('sw.js');
if (session) { enter(); sync(); } else panel('login');
