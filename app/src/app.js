// Servidor HTTP: rutas, autorización por rol (RNF-04), eventos en tiempo real y archivos estáticos.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { systemClock } from './clock.js';
import { openDb } from './db.js';
import { createProviders } from './providers.js';
import { ApiError, fail } from './util.js';
import { auth } from './services/auth.js';
import { reservations } from './services/reservations.js';
import { operations } from './services/operations.js';
import { reports } from './services/reports.js';
import { users } from './services/users.js';
import { notifications } from './services/notifications.js';

const PUBLIC = fileURLToPath(new URL('../public', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const MAX_BODY = 64 * 1024;
const MAX_INTAKE_BODY = 45 * 1024 * 1024; // 3 fotos de 10 MB en base64 (solo recepción autenticada)

const RECEPTION = ['Recepcionista', 'Administrador'];
const CASHIER = ['Cajero', 'Administrador'];
const ADMIN = ['Administrador'];
const CLIENT = ['Cliente'];
const STAFF = ['Administrador', 'Cajero', 'Lavador', 'Recepcionista'];

export function createApp({ db = openDb(), clock = systemClock(), providers, log } = {}) {
  providers ??= createProviders({ clock, log });
  const streams = new Map(); // clientId -> Set<response>
  const realtime = {
    emit(clientId, event) {
      for (const res of streams.get(clientId) ?? []) res.write(`data: ${JSON.stringify(event)}\n\n`);
    },
  };
  let url = 'http://localhost';
  const notify = notifications({ db, clock, providers, realtime });
  const account = auth({ db, clock, providers, baseUrl: () => url });
  const booking = reservations({ db, clock });
  const ops = operations({ db, clock, realtime, notify, providers, booking });
  const report = reports({ db, clock });
  const admin = users({ db, clock, providers, notify, booking });

  // [método, ruta, roles permitidos (null = público), manejador]
  const routes = [
    ['POST', '/api/client/register', null, (c) => account.register(c.body, c.key)],
    ['POST', '/api/client/login', null, (c) => account.loginClient(c.body)],
    ['POST', '/api/client/recover', null, (c) => account.recover(c.body)],
    ['POST', '/api/client/reset', null, (c) => account.reset(c.body)],
    ['PUT', '/api/client/push', CLIENT, (c) => {
      db.run('UPDATE clients SET push_enabled = ? WHERE id = ?', c.body.enabled ? 1 : 0, c.user.id);
      return { status: 200, body: { pushEnabled: !!c.body.enabled } };
    }],
    ['GET', '/api/client/slots', CLIENT, (c) => booking.slots(c.query.date)],
    ['GET', '/api/client/reservations', CLIENT, (c) => booking.list(c.user.id)],
    ['POST', '/api/client/reservations', CLIENT, (c) => booking.create(c.user.id, c.body, c.key)],
    ['GET', '/api/client/reservations/:id', CLIENT, (c) => booking.get(c.user.id, c.params.id)],
    ['PUT', '/api/client/reservations/:id', CLIENT, (c) => booking.update(c.user.id, c.params.id, c.body)],
    ['DELETE', '/api/client/reservations/:id', CLIENT, (c) => booking.cancel(c.user.id, c.params.id)],
    ['GET', '/api/client/attentions/:id', CLIENT, (c) => booking.get(c.user.id, c.params.id)],

    ['POST', '/api/staff/login', null, (c) => account.loginStaff(c.body, c.device)],
    ['POST', '/api/staff/password', STAFF, (c) => account.changeStaffPassword(c.user, c.body)],
    ['POST', '/api/staff/scan', RECEPTION, (c) => ops.scan(c.user, c.body)],
    ['GET', '/api/staff/reservations/search', RECEPTION, (c) => ops.search(c.user, c.query)],
    ['GET', '/api/staff/no-shows', ADMIN, () => ops.noShows()],
    ['POST', '/api/staff/reservations/:id/revert-no-show', ADMIN, (c) => ops.revertNoShow(c.user, c.params.id)],
    ['POST', '/api/staff/attentions/:id/intake', RECEPTION, (c) => ops.intake(c.user, c.params.id, c.body, c.key)],
    ['GET', '/api/staff/attentions/:id', RECEPTION, (c) => ops.getAttention(c.params.id)],
    ['GET', '/api/staff/my-attentions', ['Lavador'], (c) => ops.myAttentions(c.user)],
    ['POST', '/api/staff/attentions/:id/status', ['Lavador'], (c) => ops.changeStatus(c.user, c.params.id, c.body, c.key)],
    ['POST', '/api/staff/attentions/:id/correct', ADMIN, (c) => ops.correct(c.user, c.params.id, c.body)],
    ['GET', '/api/staff/attentions/:id/corrections', ADMIN, (c) => ops.corrections(c.params.id)],
    ['GET', '/api/staff/open-attentions', ADMIN, () => ops.openAttentions()],
    ['POST', '/api/staff/attentions/:id/notified', CASHIER, (c) => ops.confirmNotified(c.user, c.params.id)],
    ['GET', '/api/staff/cashier', CASHIER, (c) => ops.cashierList(c.query)],
    ['POST', '/api/staff/payments', CASHIER, (c) => ops.pay(c.user, c.body, c.key)],
    ['GET', '/api/staff/payments/:id/receipt', CASHIER, (c) => ops.receipt(c.user, c.params.id)],
    ['POST', '/api/staff/payments/:id/reprint', CASHIER, (c) => ops.reprint(c.user, c.params.id)],
    ['POST', '/api/staff/incidents', ADMIN, (c) => ops.incident(c.user, c.body)],
    ['GET', '/api/staff/incidents', ADMIN, () => ops.incidents()],
    ['GET', '/api/staff/report', ADMIN, (c) => report.sales(c.query)],
    ['GET', '/api/staff/users', ADMIN, () => admin.list()],
    ['POST', '/api/staff/users', ADMIN, (c) => admin.create(c.body, c.key)],
    ['POST', '/api/staff/users/:id/resend-invitation', ADMIN, (c) => admin.resendInvitation(c.params.id)],
    ['GET', '/api/staff/devices', ADMIN, () => admin.devices()],
    ['POST', '/api/staff/devices', ADMIN, (c) => admin.registerDevice(c.body)],
    ['POST', '/api/staff/devices/revoke', ADMIN, (c) => admin.revokeDevice(c.body)],
    ['POST', '/api/staff/users/:id/deactivate', ADMIN, (c) => admin.deactivate(c.params.id)],
    ['POST', '/api/staff/users/:id/reactivate', ADMIN, (c) => admin.reactivate(c.params.id)],
    ['POST', '/api/staff/users/:id/reset-password', ADMIN, (c) => admin.resetPassword(c.params.id)],
  ].map(([method, path, roles, handler]) => ({
    method, roles, handler, path,
    regex: new RegExp(`^${path.replace(/:(\w+)/g, '(?<$1>\\d+)')}$`),
  }));

  // Recursos inalterables: cualquier intento de cambiarlos responde 405.
  const IMMUTABLE = [/^\/api\/staff\/attentions\/\d+\/(photos|notes?)(\/\d+)?$/, /^\/api\/staff\/payments\/\d+$/];

  async function readBody(req, limit) {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size <= limit) chunks.push(chunk);
    }
    if (size > limit) fail(413, 'PAYLOAD_TOO_LARGE', 'La petición es demasiado grande');
    if (!size) return {};
    try {
      return JSON.parse(Buffer.concat(chunks).toString('utf8')) ?? {};
    } catch {
      return fail(400, 'INVALID_JSON', 'Cuerpo no válido');
    }
  }

  async function handleApi(req, res, parsed) {
    const token = req.headers.authorization?.replace(/^Bearer /, '');
    const device = req.headers['x-device-id'];
    // La inasistencia se registra al consultar desde la app del cliente y con la tarea periódica;
    // el escaneo en recepción evalúa la ventana con la hora exacta.
    // El escaneo y la búsqueda manual evalúan la ventana con la hora exacta, antes de registrar la inasistencia.
    if (!/^\/api\/staff\/(scan|reservations\/search)$/.test(parsed.pathname)) booking.sweepNoShows();

    if (req.method === 'GET' && parsed.pathname === '/api/client/events') {
      const user = account.authenticate(token, device);
      if (user.kind !== 'client') fail(403, 'FORBIDDEN', 'No autorizado');
      res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store' });
      res.write(': conectado\n\n');
      const set = streams.get(user.id) ?? streams.set(user.id, new Set()).get(user.id);
      set.add(res);
      res.on('close', () => set.delete(res));
      return null;
    }
    if (IMMUTABLE.some((r) => r.test(parsed.pathname)) && req.method !== 'GET') {
      account.authenticate(token, device);
      fail(405, 'IMMUTABLE', 'El registro guardado no se puede modificar ni eliminar');
    }
    for (const route of routes) {
      const match = route.method === req.method && route.regex.exec(parsed.pathname);
      if (!match) continue;
      let user;
      if (route.roles) {
        user = account.authenticate(token, device);
        if (!route.roles.includes(user.role)) fail(403, 'FORBIDDEN', 'No autorizado');
        if (user.mustChange && route.path !== '/api/staff/password') {
          fail(403, 'PASSWORD_CHANGE_REQUIRED', 'Debe cambiar la clave temporal');
        }
      }
      const body = await readBody(req, route.path.endsWith('/intake') ? MAX_INTAKE_BODY : MAX_BODY);
      // El estado del trabajador pudo cambiar mientras llegaba el cuerpo: se vuelve a validar.
      if (route.roles) account.authenticate(token, device);
      return route.handler({
        body, user, device, params: match.groups ?? {},
        query: Object.fromEntries(parsed.searchParams),
        key: req.headers['idempotency-key'],
      });
    }
    return fail(404, 'NOT_FOUND', 'Recurso no encontrado');
  }

  async function handleStatic(req, res, pathname) {
    const file = normalize(join(PUBLIC, pathname === '/' ? 'index.html' : pathname));
    if (req.method !== 'GET' || !file.startsWith(PUBLIC)) return res.writeHead(404).end();
    try {
      const content = await readFile(file);
      res.writeHead(200, {
        'content-type': `${TYPES[extname(file)] ?? 'application/octet-stream'}; charset=utf-8`,
        'content-security-policy': "default-src 'self'; img-src 'self' data: blob:",
        'x-content-type-options': 'nosniff',
        'cache-control': 'no-cache',
      });
      return res.end(content);
    } catch {
      return res.writeHead(404).end();
    }
  }

  const server = createServer(async (req, res) => {
    const parsed = new URL(req.url, 'http://localhost');
    if (!parsed.pathname.startsWith('/api/')) return handleStatic(req, res, parsed.pathname);
    const send = (status, body) => {
      res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
      res.end(JSON.stringify(body));
    };
    try {
      const result = await handleApi(req, res, parsed);
      if (result) send(result.status, result.body);
    } catch (error) {
      if (error instanceof ApiError) return send(error.status, { code: error.code, message: error.message, field: error.field });
      console.error(error);
      return send(500, { code: 'INTERNAL', message: 'Error interno' });
    }
  });

  let sweeper;
  return {
    db, clock, providers, notify, server,
    async listen(port = 0) {
      await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve));
      url = `http://localhost:${server.address().port}`;
      sweeper = setInterval(() => booking.sweepNoShows(), 15_000);
      sweeper.unref();
      return url;
    },
    /** Corta todas las conexiones; permite simular una caída de red en las pruebas. */
    async stop() {
      clearInterval(sweeper);
      for (const set of streams.values()) for (const res of set) res.end();
      server.closeAllConnections();
      await new Promise((resolve) => server.close(resolve));
    },
  };
}
