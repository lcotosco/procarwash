# TC-187: Respetar la hora de corte del reporte

**Resultado:** Aprobado (130 ms)

**Trazabilidad:** HU-07 / AC-08

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** 3 pagos hasta las 10:00 el 2026-12-10 por 30.00, 40.00 y 20.00

**Pasos:** 1. Generar el reporte a las 10:00:00. 2. Registrar un pago de 15.00 a las 10:00:30. 3. Revisar el reporte ya generado. 4. Generar el reporte otra vez.

**Datos de Entrada:** Corte 2026-12-10 10:00:00

**Resultado Esperado:** El 1.er reporte indica la hora de corte 2026-12-10 10:00:00 y los totales por paquete, lavador y día suman 90.00 sin incluir el pago de las 10:00:30; el 2.º reporte muestra 105.00

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
