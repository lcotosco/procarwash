// Evidencias por caso (solo con `npm run evidencias`): capturas, llamadas a la API,
// mensajes de los proveedores simulados y estado final de la base.
import { mkdirSync, rmSync, writeFileSync, appendFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

export const enabled = process.env.EVIDENCIAS === '1';
export const EVIDENCE_DIR = fileURLToPath(new URL('../reporte/evidencias', import.meta.url));
const MAX_CALLS = 200; // las pruebas de carga hacen miles de llamadas iguales
const opened = new Set();

export const caseId = (name) => name.match(/^(TC-\d{3}|UX-\d{2})/)?.[0];

/** Carpeta del caso, vacía la primera vez que se usa en esta ejecución. */
function folder(id) {
  const dir = join(EVIDENCE_DIR, id);
  if (!opened.has(id)) {
    opened.add(id);
    rmSync(dir, { recursive: true, force: true });
    mkdirSync(dir, { recursive: true });
  }
  return dir;
}

const SECRET = /pass|token|ticket|authorization/i;
function clean(value, key = '') {
  if (SECRET.test(key) && typeof value === 'string') return '***';
  if (typeof value === 'string') {
    const text = value.replace(/(reset=)[0-9a-f]+/g, '$1***').replace(/((?:clave|contraseña)[^:\n]{0,20}:\s*)\S+/gi, '$1***');
    return text.length > 300 ? `${text.slice(0, 60)}… (${text.length} caracteres)` : text;
  }
  if (Array.isArray(value)) return value.map((v) => clean(v));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, clean(v, k)]));
  return value;
}
const json = (value) => JSON.stringify(clean(value), null, 2);

/** Recolector de las llamadas de un entorno de prueba. */
export function recorder(testName) {
  const id = enabled && caseId(testName);
  if (!id) return null;
  const dir = folder(id);
  const calls = [];
  let total = 0;
  return {
    call(method, path, body, response) {
      total++;
      if (calls.length < MAX_CALLS) calls.push({ method, path, body, response });
    },
    write(db, logs) {
      if (total) {
        const text = calls.map((c, i) => `## ${i + 1}. ${c.method} ${clean(c.path)} → ${c.response.status}\n\n`
          + (c.body ? `Petición:\n\n\`\`\`json\n${json(c.body)}\n\`\`\`\n\n` : '')
          + `Respuesta:\n\n\`\`\`json\n${json(c.response.body)}\n\`\`\`\n`).join('\n');
        const omitted = total > calls.length ? `\nSe muestran ${calls.length} de ${total} llamadas.\n` : '';
        appendFileSync(join(dir, 'api.md'), `# ${id}: llamadas a la API\n${omitted}\n${text}\n`);
      }
      if (logs.length) appendFileSync(join(dir, 'mensajes.log'), `${logs.slice(0, MAX_CALLS).map((l) => clean(l)).join('\n')}\n`);
      const state = ['reservations', 'attentions', 'payments'].map((table) => {
        const rows = db.all(`SELECT * FROM ${table} LIMIT 50`);
        return `## ${table} (${db.get(`SELECT COUNT(*) n FROM ${table}`).n})\n\n\`\`\`json\n${json(rows)}\n\`\`\`\n`;
      });
      appendFileSync(join(dir, 'base-de-datos.md'), `# ${id}: estado final de la base\n\n${state.join('\n')}\n`);
    },
  };
}

/** Envuelve el navegador de un caso de interfaz para capturar cada verificación y el estado final. */
export function watch(testName, browser) {
  const id = enabled && caseId(testName);
  if (!id) return { browser, finish: async () => {} };
  const dir = folder(id);
  const pages = [];
  let shots = 0;
  let previous;
  const capture = async (page, label) => {
    const png = await page.screenshot({ full: true }).catch(() => null);
    if (!png || previous?.equals(png)) return;
    previous = png;
    const slug = label.normalize('NFD').replace(/[^a-zA-Z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40).toLowerCase();
    writeFileSync(join(dir, `${String(++shots).padStart(2, '0')}-${slug}.png`), png);
  };
  return {
    browser: {
      ...browser,
      async page() {
        const page = await browser.page();
        const number = pages.push(page);
        const { see } = page;
        page.see = async (selector, text, timeout) => {
          const value = await see(selector, text, timeout);
          await capture(page, `p${number} ${text}`);
          return value;
        };
        return page;
      },
    },
    async finish() {
      for (const [i, page] of pages.entries()) await capture(page, `p${i + 1} final`);
    },
  };
}

export const evidenceFiles = (id) => {
  try {
    return readdirSync(join(EVIDENCE_DIR, id)).filter((f) => f !== 'resultado.md').sort();
  } catch {
    return [];
  }
};
