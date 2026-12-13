// Un navegador por archivo de pruebas; los casos de interfaz se omiten si no hay Edge/Chrome.
import { after, test } from 'node:test';
import { browserPath, launch } from './browser.js';

let shared;
after(async () => { if (shared) await (await shared).close(); });

export function uiTest(name, fn) {
  test(name, { skip: browserPath ? false : 'No se encontró Edge ni Chrome', timeout: 60_000 }, async (t) => {
    shared ??= launch();
    await fn(t, await shared);
  });
}
