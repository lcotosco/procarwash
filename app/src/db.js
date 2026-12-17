import { DatabaseSync } from 'node:sqlite';
import { randomBytes } from 'node:crypto';

const SCHEMA = `
PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS clients (
  id INTEGER PRIMARY KEY, doc_type TEXT NOT NULL, doc_number TEXT NOT NULL,
  names TEXT NOT NULL, surnames TEXT NOT NULL, phone TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE, pass_hash TEXT NOT NULL, push_enabled INTEGER NOT NULL DEFAULT 0,
  UNIQUE (doc_type, doc_number)
);
CREATE TABLE IF NOT EXISTS staff (
  id INTEGER PRIMARY KEY, doc_type TEXT NOT NULL, doc_number TEXT NOT NULL,
  names TEXT NOT NULL, surnames TEXT NOT NULL, email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('Administrador','Cajero','Lavador','Recepcionista')),
  status TEXT NOT NULL DEFAULT 'Activo' CHECK (status IN ('Activo','Inactivo')),
  pass_hash TEXT NOT NULL, must_change INTEGER NOT NULL DEFAULT 1,
  UNIQUE (doc_type, doc_number)
);
CREATE TABLE IF NOT EXISTS devices (id TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY, kind TEXT NOT NULL, user_id INTEGER NOT NULL, device_id TEXT
);
CREATE TABLE IF NOT EXISTS reset_tokens (
  token_hash TEXT PRIMARY KEY, client_id INTEGER NOT NULL REFERENCES clients(id),
  issued INTEGER NOT NULL, used INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS reservations (
  id INTEGER PRIMARY KEY, client_id INTEGER NOT NULL REFERENCES clients(id),
  washer_id INTEGER NOT NULL REFERENCES staff(id),
  date TEXT NOT NULL, hour INTEGER NOT NULL, starts_at INTEGER NOT NULL,
  vehicle TEXT NOT NULL CHECK (vehicle IN ('Sedán','SUV','Camioneta')),
  package TEXT NOT NULL CHECK (package IN ('Básico','Completo')),
  status TEXT NOT NULL DEFAULT 'reservada' CHECK (status IN ('reservada','atendida','cancelada','no_asistio'))
);
-- Un lavador no puede tener dos asignaciones en la misma franja (RNF-01).
CREATE UNIQUE INDEX IF NOT EXISTS washer_slot ON reservations (date, hour, washer_id) WHERE status <> 'cancelada';
CREATE TABLE IF NOT EXISTS qr (
  token TEXT PRIMARY KEY, reservation_id INTEGER NOT NULL REFERENCES reservations(id),
  status TEXT NOT NULL DEFAULT 'vigente' CHECK (status IN ('vigente','usado','invalidado'))
);
CREATE TABLE IF NOT EXISTS attentions (
  reservation_id INTEGER PRIMARY KEY REFERENCES reservations(id),
  status TEXT NOT NULL CHECK (status IN ('Ingreso pendiente','En espera','En lavado','En secado','Listo para recoger','Cerrado')),
  plate TEXT, note TEXT, no_damage INTEGER, received_by INTEGER, ticket_hash TEXT
);
CREATE TABLE IF NOT EXISTS history (
  id INTEGER PRIMARY KEY, reservation_id INTEGER NOT NULL, status TEXT NOT NULL, at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS photos (
  id INTEGER PRIMARY KEY, reservation_id INTEGER NOT NULL REFERENCES attentions(reservation_id),
  mime TEXT NOT NULL, data BLOB NOT NULL
);
CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY, reservation_id INTEGER NOT NULL UNIQUE REFERENCES reservations(id),
  washer_id INTEGER NOT NULL, vehicle TEXT NOT NULL, package TEXT NOT NULL,
  total INTEGER NOT NULL, received INTEGER NOT NULL CHECK (received >= total), change INTEGER NOT NULL,
  commission INTEGER NOT NULL, paid_at INTEGER NOT NULL, paid_date TEXT NOT NULL, cashier_id INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS payments_date ON payments (paid_date);
CREATE TABLE IF NOT EXISTS notifications (
  event_id TEXT NOT NULL, channel TEXT NOT NULL, client_id INTEGER NOT NULL,
  message TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (event_id, channel)
);
CREATE TABLE IF NOT EXISTS events (event_id TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS idempotency (
  scope TEXT NOT NULL, key TEXT NOT NULL, status INTEGER NOT NULL, body TEXT NOT NULL,
  PRIMARY KEY (scope, key)
);

CREATE TABLE IF NOT EXISTS config (key TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS manual_scans (reservation_id INTEGER NOT NULL, user_id INTEGER NOT NULL, at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS corrections (
  id INTEGER PRIMARY KEY, reservation_id INTEGER NOT NULL, kind TEXT NOT NULL, user_id INTEGER NOT NULL,
  at INTEGER NOT NULL, reason TEXT NOT NULL, from_status TEXT, to_status TEXT
);
CREATE TABLE IF NOT EXISTS incidents (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, at INTEGER NOT NULL, reason TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS receipts (payment_id INTEGER PRIMARY KEY, status TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 1);

-- RNF-04: fotografías y pagos guardados no se editan ni eliminan.
CREATE TRIGGER IF NOT EXISTS photos_no_update BEFORE UPDATE ON photos BEGIN SELECT RAISE(ABORT, 'photo is immutable'); END;
CREATE TRIGGER IF NOT EXISTS photos_no_delete BEFORE DELETE ON photos BEGIN SELECT RAISE(ABORT, 'photo is immutable'); END;
CREATE TRIGGER IF NOT EXISTS photos_no_late_insert BEFORE INSERT ON photos
  WHEN (SELECT status FROM attentions WHERE reservation_id = NEW.reservation_id) <> 'Ingreso pendiente'
  BEGIN SELECT RAISE(ABORT, 'intake already saved'); END;
CREATE TRIGGER IF NOT EXISTS payments_no_update BEFORE UPDATE ON payments BEGIN SELECT RAISE(ABORT, 'payment is immutable'); END;
CREATE TRIGGER IF NOT EXISTS payments_no_delete BEFORE DELETE ON payments BEGIN SELECT RAISE(ABORT, 'payment is immutable'); END;
`;

// Columnas agregadas después de la primera versión (v2 de las historias de usuario).
const COLUMNS = [
  ['clients', 'failed_attempts', 'INTEGER NOT NULL DEFAULT 0'], ['clients', 'locked_until', 'INTEGER'],
  ['staff', 'failed_attempts', 'INTEGER NOT NULL DEFAULT 0'], ['staff', 'locked', 'INTEGER NOT NULL DEFAULT 0'],
  ['staff', 'temp_expires', 'INTEGER'], ['staff', 'invitation', "TEXT NOT NULL DEFAULT 'ENVIADA'"],
  ['sessions', 'revoked', 'INTEGER NOT NULL DEFAULT 0'],
  ['reservations', 'reverted_until', 'INTEGER'],
  ['attentions', 'version', 'INTEGER NOT NULL DEFAULT 1'], ['attentions', 'notice', 'TEXT'],
  ['attentions', 'notice_round', 'INTEGER NOT NULL DEFAULT 0'],
];

function migrate(db) {
  for (const [table, column, ddl] of COLUMNS) {
    if (!db.prepare(`PRAGMA table_info(${table})`).all().some((c) => c.name === column)) {
      db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${ddl}`);
    }
  }
}

export function openDb(path = ':memory:') {
  const db = new DatabaseSync(path);
  db.exec('PRAGMA busy_timeout = 5000; PRAGMA journal_mode = WAL;');
  db.exec(SCHEMA);
  migrate(db);
  const cache = new Map();
  const prepare = (sql) => cache.get(sql) ?? cache.set(sql, db.prepare(sql)).get(sql);
  return {
    get: (sql, ...args) => prepare(sql).get(...args),
    all: (sql, ...args) => prepare(sql).all(...args),
    run: (sql, ...args) => prepare(sql).run(...args),
    /** Bloqueo pesimista: BEGIN IMMEDIATE toma el candado de escritura antes de leer. */
    tx(fn) {
      db.exec('BEGIN IMMEDIATE');
      try {
        const result = fn();
        db.exec('COMMIT');
        return result;
      } catch (error) {
        db.exec('ROLLBACK');
        throw error;
      }
    },
    /** Secreto para firmar QR y tickets: se genera una vez y se conserva en la base. */
    secret() {
      let row = prepare("SELECT value FROM config WHERE key = 'secret'").get();
      if (!row) {
        prepare("INSERT OR IGNORE INTO config VALUES ('secret', ?)").run(randomBytes(32).toString('hex'));
        row = prepare("SELECT value FROM config WHERE key = 'secret'").get();
      }
      return row.value;
    },
    close: () => db.close(),
  };
}
