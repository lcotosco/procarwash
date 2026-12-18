# TC-203: Rechazar fechas futuras en el reporte

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 188)
- **Tiempo de ejecución:** 122 ms
- **Trazabilidad:** HU-07 / AC-03
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Hoy 2026-12-10; administrador autenticado

**Pasos:** 1. Consultar 2026-12-10 a 2026-12-10 (hoy). 2. Consultar 2026-12-10 a 2026-12-11 (mañana).

**Datos:** [1] fin 2026-12-10; [2] fin 2026-12-11

**Resultado esperado:** [1] HTTP 200 con los pagos de hoy; [2] HTTP 422 y no se genera reporte

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
