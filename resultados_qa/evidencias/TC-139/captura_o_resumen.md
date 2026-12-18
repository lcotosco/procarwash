# TC-139: Validar el rango máximo de 31 días

- **Estado:** PASSED
- **Prioridad RBT:** P4 (orden 204)
- **Tiempo de ejecución:** 128 ms
- **Trazabilidad:** HU-07 / AC-03
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Hoy 2026-12-10; administrador autenticado

**Pasos:** 1. Consultar 2026-11-09 a 2026-12-09 (31 días). 2. Consultar 2026-11-08 a 2026-12-09 (32 días).

**Datos:** [1] 2026-11-09 a 2026-12-09; [2] 2026-11-08 a 2026-12-09

**Resultado esperado:** [1] HTTP 200; [2] HTTP 422 y no se genera reporte

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
