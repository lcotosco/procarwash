// Ejecuta los casos de prueba y genera el informe por TC en app/reporte/.
import { run } from 'node:test';
import { spec } from 'node:test/reporters';
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const args = process.argv.slice(2);
const withEvidence = args.includes('--evidencias');
if (withEvidence) process.env.EVIDENCIAS = '1'; // lo heredan los procesos de prueba
const { EVIDENCE_DIR, evidenceFiles } = await import('./evidence.js');

const here = fileURLToPath(new URL('.', import.meta.url));
const files = readdirSync(here).filter((f) => f.endsWith('.test.js')).map((f) => join(here, f));
const filter = args.find((a) => !a.startsWith('--')); // p. ej.: node tests/run.js TC-07
if (withEvidence && !filter) rmSync(EVIDENCE_DIR, { recursive: true, force: true });

const results = new Map();
const notes = new Map();
const stream = run({ files, concurrency: 2, ...(filter && { testNamePatterns: [new RegExp(filter)] }) });
const record = (status) => (event) => {
  const id = event.name.match(/^TC-\d{3}/)?.[0];
  if (!id) return;
  const skipped = event.skip !== undefined && event.skip !== false;
  // Un marcador "No ejecutado" nunca reemplaza el resultado de una prueba que sí se ejecutó.
  if (skipped && results.has(id) && results.get(id).status !== 'No ejecutado') return;
  results.set(id, {
    status: skipped ? 'No ejecutado' : status,
    ms: Math.round(event.details.duration_ms),
    error: status === 'Falló' ? String(event.details.error.cause?.message ?? event.details.error.message).split('\n')[0] : '',
  });
};
stream.on('test:pass', record('Aprobado'));
stream.on('test:fail', record('Falló'));
stream.on('test:fail', () => { process.exitCode = 1; });
stream.on('test:diagnostic', (event) => { if (/^p9[59]/.test(event.message)) notes.set(event.file, event.message); });

const output = stream.compose(spec);
output.pipe(process.stdout);
output.on('end', () => {
  if (!filter) report();
  if (withEvidence) evidenceReport();
});

function parseCsv(text) {
  const rows = [[]];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; } else if (c === '"') quoted = false; else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { rows.at(-1).push(cell); cell = ''; } else if (c === '\n') { rows.at(-1).push(cell.replace(/\r$/, '')); cell = ''; rows.push([]); } else cell += c;
  }
  if (cell) rows.at(-1).push(cell);
  return rows.filter((r) => r.length > 1).slice(1);
}

function report() {
  const matrix = join(here, '../../Casos-Prueba-HU-Carwash.csv');
  const cases = existsSync(matrix)
    ? parseCsv(readFileSync(matrix, 'utf8').replace(/^﻿/, '')).map(([id, trace, title]) => ({ id, trace, title }))
    : [...results.keys()].map((id) => ({ id, trace: '', title: '' }));
  cases.sort((a, b) => a.id.localeCompare(b.id));
  const rows = cases.map((c) => ({ ...c, ...(results.get(c.id) ?? { status: 'Sin prueba', ms: 0, error: '' }) }));
  const count = (status) => rows.filter((r) => r.status === status).length;
  if (count('Sin prueba')) process.exitCode = 1;

  const byStory = {};
  for (const r of rows) {
    const story = r.trace.split(' ')[0] || '-';
    byStory[story] ??= { total: 0, ok: 0 };
    byStory[story].total++;
    if (r.status === 'Aprobado') byStory[story].ok++;
  }
  const md = [
    '# Resultados de ejecución: Car Wash', '',
    `Generado: ${new Date().toLocaleString('es-PE', { timeZone: 'America/Lima' })} (hora Perú) · Node ${process.version}`, '',
    'Entorno: local, base SQLite en memoria, reloj controlado y proveedores de correo, SMS y push **simulados**.', '',
    `| Total | Aprobados | Fallidos | No ejecutados | Sin prueba |`, '|--:|--:|--:|--:|--:|',
    `| ${rows.length} | ${count('Aprobado')} | ${count('Falló')} | ${count('No ejecutado')} | ${count('Sin prueba')} |`, '',
    '| Historia | Aprobados / Total |', '|---|--:|',
    ...Object.entries(byStory).sort().map(([hu, v]) => `| ${hu} | ${v.ok} / ${v.total} |`), '',
    ...(notes.size ? ['Tiempos medidos (no representan producción):', '', ...[...notes].map(([file, m]) => `- ${file.split(/[\\/]/).pop()}: ${m}`), ''] : []),
    '| ID | Trazabilidad | Título | Resultado | ms | Detalle |', '|---|---|---|---|--:|---|',
    ...rows.map((r) => `| ${r.id} | ${r.trace} | ${r.title} | ${r.status} | ${r.ms} | ${r.error.replace(/\|/g, '/')} |`), '',
  ].join('\n');
  const quote = (v) => `"${String(v).replace(/"/g, '""')}"`;
  const csv = '﻿' + [['ID', 'Trazabilidad', 'Título', 'Resultado', 'Duración (ms)', 'Detalle'],
    ...rows.map((r) => [r.id, r.trace, r.title, r.status, r.ms, r.error])].map((r) => r.map(quote).join(',')).join('\r\n');

  const dir = join(here, '../reporte');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'Resultados.md'), md);
  writeFileSync(join(dir, 'Resultados.csv'), csv);
  console.log(`\nInforme: reporte/Resultados.md · Aprobados ${count('Aprobado')}/${rows.length}, fallidos ${count('Falló')}, no ejecutados ${count('No ejecutado')}, sin prueba ${count('Sin prueba')}`);
}

/** Escribe resultado.md en la carpeta de cada caso ejecutado y un índice general. */
function evidenceReport() {
  const matrix = join(here, '../../Casos-Prueba-HU-Carwash.csv');
  const text = existsSync(matrix) ? readFileSync(matrix, 'utf8').replace(/^\uFEFF/, '') : '';
  const [header = []] = text ? parseCsv(`x,x\n${text}`) : [];
  const cases = new Map((text ? parseCsv(text) : []).map((row) => [row[0], row]));
  const index = [];
  for (const [id, result] of [...results].sort(([a], [b]) => a.localeCompare(b))) {
    const row = cases.get(id) ?? [];
    const dir = join(EVIDENCE_DIR, id);
    mkdirSync(dir, { recursive: true });
    const attached = evidenceFiles(id);
    writeFileSync(join(dir, 'resultado.md'), [
      `# ${id}: ${row[2] ?? ''}`, '',
      `**Resultado:** ${result.status} (${result.ms} ms)`, ...(result.error ? ['', `**Error:** ${result.error}`] : []), '',
      ...header.slice(1).flatMap((name, i) => (i === 1 || !row[i + 1] ? [] : [`**${name}:** ${row[i + 1]}`, ''])),
      '## Evidencias', '',
      ...(attached.length ? attached.flatMap((file) => (file.endsWith('.png') ? [`![${file}](${file})`, ''] : [`- [${file}](${file})`])) : ['Sin archivos: el caso no usa la API, la base ni la interfaz.']), '',
    ].join('\n'));
    const shots = attached.filter((file) => file.endsWith('.png')).length;
    index.push(`| [${id}](${id}/resultado.md) | ${row[2] ?? ''} | ${result.status} | ${shots} |`);
  }
  writeFileSync(join(EVIDENCE_DIR, 'README.md'), [
    '# Evidencias por caso de prueba', '',
    'Generadas con `npm run evidencias` sobre datos ficticios, base en memoria, reloj controlado y proveedores simulados.', '',
    '| Caso | Título | Resultado | Capturas |', '|---|---|---|--:|', ...index, '',
  ].join('\n'));
  console.log(`Evidencias: reporte/evidencias/ (${index.length} casos)`);
}
