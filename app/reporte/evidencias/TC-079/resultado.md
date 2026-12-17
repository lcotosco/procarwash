# TC-079: Cuadrar los totales por todas las vistas

**Resultado:** Aprobado (140 ms)

**Trazabilidad:** HU-07 / AC-04

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Pagos 08 y 09-12: Sedán Completo (Juan, activo) y Camioneta Básico (Luis, inactivo); reloj del servidor fijo en 2026-12-10 08:00

**Pasos:** 1. Generar del 08 al 09.

**Datos de Entrada:** 30.00 el 2026-12-08 y 25.00 el 2026-12-09

**Resultado Esperado:** Efectivo 55.00; Completo 30.00; Básico 25.00; 2026-12-08: 30.00; 2026-12-09: 25.00; Juan: ventas 30.00 y comisión 3.00; Luis: ventas 25.00 y comisión 3.75; comisión total 6.75; hora de corte 2026-12-10 08:00 (momento de generación)

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
