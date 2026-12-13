// HU-07: ventas por rango de fechas (fecha de pago, hora Perú) y comisiones.
import { peruDateTime } from '../clock.js';
import { fail } from '../util.js';

export function reports({ db, clock }) {
  const soles = (cents) => cents / 100;
  const isDate = (text) => /^\d{4}-\d{2}-\d{2}$/.test(text ?? '') && !Number.isNaN(Date.parse(text));

  return {
    sales({ from, to }) {
      if (!isDate(from) || !isDate(to)) fail(422, 'INVALID_DATE', 'Indica fecha de inicio y fin');
      if (from > to) fail(422, 'INVALID_RANGE', 'La fecha de inicio no debe ser mayor a la fecha fin');
      const where = 'WHERE p.paid_date BETWEEN ? AND ?';
      const totals = db.get(`SELECT COUNT(*) payments, COALESCE(SUM(total),0) total, COALESCE(SUM(commission),0) commission FROM payments p ${where}`, from, to);
      const byPackage = { 'Básico': 0, 'Completo': 0 };
      for (const row of db.all(`SELECT package, SUM(total) total FROM payments p ${where} GROUP BY package`, from, to)) {
        byPackage[row.package] = soles(row.total);
      }
      const byDay = db.all(`SELECT paid_date date, SUM(total) total FROM payments p ${where} GROUP BY paid_date ORDER BY paid_date`, from, to)
        .map((row) => ({ date: row.date, total: soles(row.total) }));
      const byWasher = db.all(`
        SELECT s.id, s.names || ' ' || s.surnames AS name, s.status,
          COALESCE(SUM(p.total),0) sales, COALESCE(SUM(p.commission),0) commission
        FROM staff s LEFT JOIN payments p ON p.washer_id = s.id AND p.paid_date BETWEEN ? AND ?
        WHERE s.role = 'Lavador' GROUP BY s.id ORDER BY s.id`, from, to)
        .map((row) => ({ ...row, sales: soles(row.sales), commission: soles(row.commission) }));
      return {
        status: 200,
        body: {
          from, to, cutoff: peruDateTime(clock.now()), payments: totals.payments,
          totalCash: soles(totals.total), totalCommission: soles(totals.commission),
          byPackage, byDay, byWasher,
        },
      };
    },
  };
}
