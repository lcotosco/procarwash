export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
export const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const money = (value) => `S/ ${Number(value).toFixed(2)}`;
export const newKey = () => [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
export const OFFLINE_MESSAGE = 'No se encuentra conectado a una red';

/** Llamada a la API. Lanza {offline:true} si no hay red. */
export async function api(method, path, { body, token, device, key } = {}) {
  const headers = {};
  if (body) headers['content-type'] = 'application/json';
  if (token) headers.authorization = `Bearer ${token}`;
  if (device) headers['x-device-id'] = device;
  if (key) headers['idempotency-key'] = key;
  let response;
  try {
    response = await fetch(path, { method, headers, body: body && JSON.stringify(body) });
  } catch {
    throw Object.assign(new Error(OFFLINE_MESSAGE), { offline: true });
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw Object.assign(new Error(data.message ?? 'Error'), { status: response.status, ...data });
  return data;
}

export function say(text, isError = false) {
  const box = $('#message');
  clearTimeout(toastTimer);
  // Los errores permanecen hasta la siguiente acción; los avisos de éxito se retiran solos.
  if (text && !isError) toastTimer = setTimeout(() => { box.hidden = true; }, 9000);
  box.onclick = () => { box.hidden = true; };
  box.setAttribute('role', isError ? 'alert' : 'status');
  box.textContent = text;
  box.className = isError ? 'error' : 'ok';
  box.hidden = !text;
}

export const formData = (form) => Object.fromEntries(new FormData(form));

let toastTimer;

/** Marca el botón como ocupado sin deshabilitarlo (la idempotencia la garantiza el servidor). */
export async function busy(button, task) {
  button?.setAttribute('aria-busy', 'true');
  try {
    return await task();
  } finally {
    button?.removeAttribute('aria-busy');
  }
}

/** Pide confirmación antes de una acción destructiva. */
export function ask(title, detail, okLabel) {
  const dialog = document.createElement('dialog');
  dialog.innerHTML = `<h3>${esc(title)}</h3><p>${esc(detail)}</p><div class="actions">
    <button type="button" class="secondary" value="no">Volver</button>
    <button type="button" class="danger solid" value="yes">${esc(okLabel)}</button></div>`;
  document.body.append(dialog);
  dialog.addEventListener('click', (e) => e.target.value && dialog.close(e.target.value));
  dialog.showModal();
  return new Promise((resolve) => dialog.addEventListener('close', () => {
    dialog.remove();
    resolve(dialog.returnValue === 'yes');
  }, { once: true }));
}

/** Añade «Mostrar contraseña» y, en claves nuevas, la lista de requisitos. */
function enhancePasswords() {
  for (const input of $$('input[type=password]')) {
    const wrap = document.createElement('div');
    wrap.className = 'rules-slot';
    wrap.innerHTML = '<label class="reveal"><input type="checkbox"> Mostrar contraseña</label>';
    wrap.querySelector('input').addEventListener('change', (e) => { input.type = e.target.checked ? 'text' : 'password'; });
    input.closest('label').after(wrap);
    if (input.autocomplete !== 'new-password') continue;
    const rules = [
      ['6 a 8 caracteres', (v) => v.length >= 6 && v.length <= 8],
      ['Una letra', (v) => /\p{L}/u.test(v)],
      ['Un número', (v) => /\d/.test(v)],
      ['Un carácter especial', (v) => /[^\p{L}\d\s]/u.test(v)],
    ];
    const list = document.createElement('ul');
    list.className = 'rules';
    list.innerHTML = rules.map(([text]) => `<li>${text}</li>`).join('');
    wrap.append(list);
    const check = () => rules.forEach(([, ok], i) => list.children[i].classList.toggle('met', ok(input.value)));
    input.addEventListener('input', check);
    input.form.addEventListener('reset', () => setTimeout(check));
  }
}
enhancePasswords();

/** Envía un formulario mostrando los errores del servidor. */
export function onSubmit(form, handler, { disable = false } = {}) {
  $(form).addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = event.submitter;
    if (disable && button?.disabled) return;
    say('');
    $$('[aria-invalid]', event.target).forEach((el) => el.removeAttribute('aria-invalid'));
    // Los botones críticos (reporte, alta de usuarios) se deshabilitan mientras dura la petición.
    if (disable && button) button.disabled = true;
    try {
      await busy(button, () => handler(formData(event.target), event.target));
    } catch (error) {
      say(error.message, true);
      if (error.field) event.target.elements[error.field]?.setAttribute('aria-invalid', 'true');
    } finally {
      if (disable && button) button.disabled = false;
    }
  });
}

/** Rechaza con "Reintente" si la tarea no responde en `ms`. */
export const withTimeout = (task, ms = 15_000) => new Promise((resolve, reject) => {
  const timer = setTimeout(() => reject(new Error('Reintente')), ms);
  task().then(resolve, reject).finally(() => clearTimeout(timer));
});
