// Arranque local de demostración: `npm start`
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createApp } from './app.js';
import { openDb } from './db.js';
import { seed } from './seed.js';

const dataDir = fileURLToPath(new URL('../data/', import.meta.url));
mkdirSync(dataDir, { recursive: true });
const db = openDb(process.env.DB_PATH ?? `${dataDir}carwash.db`);
seed(db);

const app = createApp({ db, log: console.log });
const url = await app.listen(Number(process.env.PORT ?? 3000));
console.log(`Car Wash en ${url}`);
console.log(`  Cliente:  ${url}/cliente.html`);
console.log(`  Personal: ${url}/personal.html  (usuarios de demostración en src/seed.js)`);
