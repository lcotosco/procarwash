// Datos ficticios de demostración. NO usar estas claves fuera del entorno local.
import { hashPassword, temporaryPassword } from './util.js';

export const DEMO_DEVICE = 'TABLET-DEMO-01';
export const DEMO_STAFF_PASSWORD = 'Demo#26';
export const DEMO_CLIENT = { docType: 'DNI', docNumber: '45678912', password: 'Lava@202' };

/**
 * Carga inicial: crea los 2 primeros administradores (con clave temporal de cambio obligatorio)
 * y la primera tablet reconocida. Se puede ejecutar varias veces: no duplica nada.
 * Los accesos salen por el proveedor de correo.
 */
export function bootstrap(db, { clock, providers, admins, device = 'TABLET-01' } = {}) {
  const defaults = admins ?? [
    { doc: '40000001', names: 'Administrador', surnames: 'Uno', email: 'admin1@carwash.local' },
    { doc: '40000002', names: 'Administrador', surnames: 'Dos', email: 'admin2@carwash.local' },
  ];
  db.run('INSERT OR IGNORE INTO devices VALUES (?)', device);
  if (db.get("SELECT 1 FROM staff WHERE role = 'Administrador' LIMIT 1")) return [];
  const expires = (clock?.now() ?? Date.now()) + 48 * 3600_000;
  return defaults.map(({ doc, names, surnames, email }) => {
    const password = temporaryPassword();
    db.run(`INSERT INTO staff (doc_type, doc_number, names, surnames, email, role, pass_hash, must_change, temp_expires)
      VALUES ('DNI', ?, ?, ?, ?, 'Administrador', ?, 1, ?)`, doc, names, surnames, email, hashPassword(password), expires);
    providers?.sendEmail(email, 'Accesos Car Wash', `Usuario: ${doc} Clave temporal: ${password}`);
    return { doc, email };
  });
}

export function seed(db) {
  db.run('INSERT OR IGNORE INTO devices VALUES (?)', DEMO_DEVICE);
  db.run('INSERT OR IGNORE INTO devices VALUES (?)', 'TABLET-DEMO-02');
  if (db.get('SELECT 1 FROM staff LIMIT 1')) return;
  const hash = hashPassword(DEMO_STAFF_PASSWORD);
  const staff = [
    ['40000001', 'Ana', 'Admin', 'Administrador'], ['40000002', 'Beto', 'Admin', 'Administrador'],
    ['40000003', 'Carla', 'Caja', 'Cajero'], ['40000004', 'Rosa', 'Recepción', 'Recepcionista'],
    ['40112233', 'Juan', 'Quispe', 'Lavador'], ['40112234', 'Luis', 'Rojas', 'Lavador'], ['40112235', 'Pedro', 'Díaz', 'Lavador'],
  ];
  for (const [doc, names, surnames, role] of staff) {
    db.run("INSERT INTO staff (doc_type, doc_number, names, surnames, email, role, pass_hash, must_change) VALUES ('DNI',?,?,?,?,?,?,0)",
      doc, names, surnames, `${names.toLowerCase()}.${doc}@demo.local`, role, hash);
  }
  db.run("INSERT INTO clients (doc_type, doc_number, names, surnames, phone, email, pass_hash) VALUES ('DNI',?,'María','Cliente','987654321','maria@demo.local',?)",
    DEMO_CLIENT.docNumber, hashPassword(DEMO_CLIENT.password));
}
