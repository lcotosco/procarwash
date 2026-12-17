import { $, $$, api, esc, newKey, say, onSubmit, formData, ask, busy } from './common.js';
import { qrSvg } from './qr.js';

let token = sessionStorage.getItem('clientToken');
let editing = null;
let slots = [];
let reservations = [];
let registerKey = newKey();
let reservationKey = newKey();
let resetToken = null;
let stream = null;

const call = (method, path, body, key) => api(method, `/api/client${path}`, { body, token, key });

function show(view) {
  $$('main > section').forEach((s) => { s.hidden = s.id !== `view-${view}`; });
  $('#logout').hidden = view !== 'home';
  scrollTo(0, 0);
}

$$('[data-go]').forEach((b) => b.addEventListener('click', () => { say(''); show(b.dataset.go); }));

onSubmit('#register-form', async (data, form) => {
  let result;
  try {
    result = await call('POST', '/register', data, registerKey);
  } catch (error) {
    // Sin respuesta del servicio: se conserva la misma clave para que el reintento no duplique la cuenta.
    if (error.offline || error.status >= 500) throw new Error('Error al registrar, vuelva a intentarlo');
    throw error;
  }
  say(result.message);
  form.reset();
  registerKey = newKey();
  show('login');
});

onSubmit('#login-form', async (data, form) => {
  const result = await call('POST', '/login', data);
  token = result.token;
  sessionStorage.setItem('clientToken', token);
  sessionStorage.setItem('pushEnabled', result.pushEnabled ? '1' : '');
  form.reset();
  await enter();
});

onSubmit('#recover-form', async (data) => say((await call('POST', '/recover', data)).message));

onSubmit('#reset-form', async (data) => {
  say((await call('POST', '/reset', { ...data, token: resetToken })).message);
  show('login');
});

$('#logout').addEventListener('click', () => {
  sessionStorage.clear();
  location.reload();
});

$('#push').addEventListener('change', async (event) => {
  await call('PUT', '/push', { enabled: event.target.checked });
  sessionStorage.setItem('pushEnabled', event.target.checked ? '1' : '');
});

// ---- Reservas ----
const form = $('#reservation-form');

let slotsRun = 0;
async function loadSlots() {
  const date = form.elements.date.value;
  if (!date) return;
  const run = ++slotsRun;
  const fetched = (await call('GET', `/slots?date=${date}`)).slots;
  if (run !== slotsRun) return; // una consulta más reciente ya está en curso: esta respuesta quedó vieja
  const previous = form.elements.hour.value; // lo elegido mientras se esperaba la respuesta se conserva
  slots = fetched;
  $('#hour').innerHTML = slots.map((s) => {
    const mine = editing && editing.date === date && editing.hour === s.hour;
    const full = s.remaining === 0 && !mine;
    return `<option value="${s.hour}" ${full ? 'disabled' : ''}>${s.label} ${full ? '· sin cupo, elige otra fecha' : `· ${s.remaining} cupos`}</option>`;
  }).join('');
  const options = $$('#hour option');
  (options.find((o) => o.value === previous && !o.disabled) ?? options.find((o) => !o.disabled) ?? options[0]).selected = true;
  renderWashers();
}

function renderWashers() {
  const slot = slots.find((s) => String(s.hour) === form.elements.hour.value);
  const previous = form.elements.washerId.value;
  const date = form.elements.date.value;
  $('#washer').innerHTML = '<option value="">Selecciona un lavador</option>' + (slot?.washers ?? []).map((w) => {
    const mine = editing && editing.date === date && editing.hour === slot.hour && editing.washerId === w.id;
    const free = w.available || mine;
    return `<option value="${w.id}" ${free ? '' : 'disabled'}>${esc(w.name)}${free ? '' : ' · ocupado'}</option>`;
  }).join('');
  if ($$('#washer option').some((o) => o.value === previous && !o.disabled)) form.elements.washerId.value = previous;
}

form.elements.date.addEventListener('change', () => loadSlots().catch((e) => say(e.message, true)));
form.elements.hour.addEventListener('change', renderWashers);
form.addEventListener('input', () => { reservationKey = newKey(); });

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = formData(form);
  data.hour = Number(data.hour);
  data.washerId = Number(data.washerId) || null;
  try {
    await busy(event.submitter, () => (editing
      ? call('PUT', `/reservations/${editing.id}`, data)
      : call('POST', '/reservations', data, reservationKey)));
    say(editing ? 'Reserva actualizada. Se generó un nuevo QR.' : 'Reserva confirmada');
    reservationKey = newKey();
    stopEditing();
  } catch (error) {
    say(error.message, true);
  }
  await refresh();
});

function stopEditing() {
  editing = null;
  $('#reservation-title').textContent = 'Nueva reserva';
  $('#cancel-edit').hidden = true;
}
$('#cancel-edit').addEventListener('click', () => { stopEditing(); loadSlots(); });

$('#reservations').addEventListener('click', async (event) => {
  const { action, id } = event.target.dataset;
  if (!action) return;
  const reservation = reservations.find((r) => r.id === Number(id));
  if (action === 'cancel') {
    const detail = `Reserva del ${formatDate(reservation.date)} a las ${String(reservation.hour).padStart(2, '0')}:00. Perderás este horario.`;
    if (!await ask('¿Cancelar la reserva?', detail, 'Sí, cancelar')) return;
    try {
      say((await call('DELETE', `/reservations/${id}`)).message);
    } catch (error) {
      say(error.message, true);
    }
    return refresh();
  }
  editing = reservation;
  $('#reservation-title').textContent = `Modificar reserva #${id}`;
  $('#cancel-edit').hidden = false;
  for (const name of ['date', 'vehicle', 'package']) form.elements[name].value = reservation[name];
  await loadSlots();
  form.elements.hour.value = reservation.hour;
  renderWashers();
  form.elements.washerId.value = reservation.washerId;
  form.scrollIntoView();
});

const formatDate = (date) => new Intl.DateTimeFormat('es-PE', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })
  .format(new Date(`${date}T00:00:00Z`));

const clock = (ms) => new Intl.DateTimeFormat('es-PE', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Lima' }).format(ms);

async function loadReservations() {
  const cacheKey = 'reservations-cache';
  let updated = Date.now();
  let offline = false;
  try {
    reservations = (await call('GET', '/reservations')).reservations;
    localStorage.setItem(cacheKey, JSON.stringify({ reservations, updated }));
  } catch (error) {
    if (!error.offline) throw error;
    const cached = JSON.parse(localStorage.getItem(cacheKey) ?? 'null');
    if (!cached) throw error;
    ({ reservations, updated } = cached);
    offline = true;
  }
  $('#updated').hidden = false;
  $('#updated').textContent = offline
    ? `Sin conexión. Último estado actualizado a las ${clock(updated)}`
    : `Actualizado a las ${clock(updated)}`;
  $('#reservations').innerHTML = reservations.map((r) => `
    <li data-id="${r.id}">
      <div>
        <strong class="when">${esc(formatDate(r.date))} · ${String(r.hour).padStart(2, '0')}:00</strong>
        <span class="status" data-status="${esc(r.status)}">${esc(r.status)}</span>
        ${r.notice === 'AVISO_NO_ENTREGADO' ? '<p class="warn">Tu vehículo está listo para recoger. Acércate a caja.</p>' : ''}
        <p>${esc(r.vehicle)} · ${esc(r.package)} · ${esc(r.washer)}</p>
      </div>
      ${r.qr ? `<figure>${qrSvg(r.qr)}<figcaption class="code">${esc(r.qr)}</figcaption></figure>
        <div class="actions"><button type="button" class="secondary" data-action="edit" data-id="${r.id}">Modificar</button>
        <button type="button" class="danger" data-action="cancel" data-id="${r.id}">Cancelar reserva</button></div>` : ''}
    </li>`).join('') || '<li class="empty">Aún no tienes reservas. Elige fecha y horario para crear la primera.</li>';
}

const refresh = () => Promise.all([loadReservations(), loadSlots()]);

// ---- Tiempo real (RF-02, RNF-03) ----
async function listen() {
  if (stream) return;
  stream = new AbortController();
  while (token) {
    try {
      const response = await fetch('/api/client/events', { headers: { authorization: `Bearer ${token}` }, signal: stream.signal });
      if (response.status === 401) return sessionStorage.clear();
      await loadReservations();
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += value;
        const parts = buffer.split('\n\n');
        buffer = parts.pop();
        for (const part of parts) {
          if (!part.startsWith('data: ')) continue;
          const event = JSON.parse(part.slice(6));
          if (event.type === 'notification') say(event.message);
          await loadReservations();
        }
      }
    } catch { await loadReservations().catch(() => {}); /* sin red: se muestra el último estado y se reintenta */ }
    await new Promise((resolve) => setTimeout(resolve, 2000));
  }
}

async function enter() {
  show('home');
  $('#push').checked = !!sessionStorage.getItem('pushEnabled');
  try {
    const { today } = await call('GET', '/slots?date=2000-01-01');
    form.elements.date.min = today;
    form.elements.date.value ||= today;
    await refresh();
    listen();
  } catch (error) {
    if (error.status === 401) {
      sessionStorage.clear();
      token = null;
      return show('login');
    }
    say(error.message, true);
  }
}

function start() {
  const match = location.hash.match(/^#reset=([0-9a-f]+)$/);
  if (match) {
    resetToken = match[1];
    history.replaceState(null, '', location.pathname);
    return show('reset');
  }
  return token ? enter() : show('login');
}
addEventListener('hashchange', start);
start();
