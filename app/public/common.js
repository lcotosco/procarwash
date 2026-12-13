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
  box.textContent = text;
  box.className = isError ? 'error' : 'ok';
  box.hidden = !text;
}

export const formData = (form) => Object.fromEntries(new FormData(form));

/** Envía un formulario mostrando los errores del servidor. */
export function onSubmit(form, handler) {
  $(form).addEventListener('submit', async (event) => {
    event.preventDefault();
    say('');
    $$('[aria-invalid]', event.target).forEach((el) => el.removeAttribute('aria-invalid'));
    try {
      await handler(formData(event.target), event.target);
    } catch (error) {
      say(error.message, true);
      if (error.field) event.target.elements[error.field]?.setAttribute('aria-invalid', 'true');
    }
  });
}
