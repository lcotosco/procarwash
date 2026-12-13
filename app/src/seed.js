// Datos ficticios de demostración. NO usar estas claves fuera del entorno local.
import { hashPassword } from './util.js';

export const DEMO_DEVICE = 'TABLET-DEMO-01';
export const DEMO_STAFF_PASSWORD = 'Demo#26';
export const DEMO_CLIENT = { docType: 'DNI', docNumber: '45678912', password: 'Lava@202' };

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
