// Cola de operaciones para trabajar sin conexión (RNF-02). Persiste en IndexedDB.
import { api } from './common.js';

const open = new Promise((resolve, reject) => {
  const request = indexedDB.open('carwash', 1);
  request.onupgradeneeded = () => {
    request.result.createObjectStore('ops', { keyPath: 'seq', autoIncrement: true }).createIndex('id', 'id', { unique: true });
  };
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});

async function run(mode, action) {
  const db = await open;
  return new Promise((resolve, reject) => {
    const tx = db.transaction('ops', mode);
    const request = action(tx.objectStore('ops'));
    tx.oncomplete = () => resolve(request.result);
    tx.onerror = () => reject(tx.error);
  });
}

export const pending = () => run('readonly', (s) => s.getAll());

/** `id` identifica la operación: un segundo toque en Guardar no crea otra. */
export async function enqueue(op) {
  const exists = (await pending()).some((o) => o.id === op.id);
  if (!exists) await run('readwrite', (s) => s.add(op)).catch(() => {});
}

let chain = Promise.resolve();

/** Envía en orden las operaciones del usuario. Devuelve los resultados por id. */
export function flush(session, onDone) {
  chain = chain.then(async () => {
    const results = new Map();
    if (!session()) return results;
    for (const op of await pending()) {
      const { token, device, username } = session() ?? {};
      if (op.username !== username) continue;
      try {
        const data = await api('POST', op.path, { body: op.body, token, device, key: op.key });
        results.set(op.id, { ok: true, data });
      } catch (error) {
        // Sin red, sesión caducada o error del servidor: se conserva y se reintenta.
        if (error.offline || error.status === 401 || error.status >= 500
          || ['PASSWORD_CHANGE_REQUIRED', 'UNKNOWN_DEVICE'].includes(error.code)) break;
        results.set(op.id, { ok: false, error });
      }
      await run('readwrite', (s) => s.delete(op.seq));
    }
    if (results.size) await onDone?.(results);
    return results;
  }).catch((error) => { console.error(error); return new Map(); });
  return chain;
}
