# TC-080: Generar el reporte dentro del SLA

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 141)
- **Tiempo de ejecución:** 3497 ms
- **Trazabilidad:** HU-07 / AC-05
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** 31 días con 650 pagos

**Pasos:** 1. Generar 1000 veces. 2. Medir.

**Datos:** Rango 2026-11-09 a 2026-12-09

**Resultado esperado:** p99 menor a 5 s

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
