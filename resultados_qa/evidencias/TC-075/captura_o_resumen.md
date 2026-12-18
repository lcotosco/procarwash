# TC-075: Rechazar inicio mayor que fin

- **Estado:** PASSED
- **Prioridad RBT:** P4 (orden 200)
- **Tiempo de ejecución:** 145 ms
- **Trazabilidad:** HU-07 / AC-02
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Administrador autenticado

**Pasos:** 1. Elegir fechas. 2. Generar.

**Datos:** Inicio 2026-12-10; fin 2026-12-09

**Resultado esperado:** HTTP 422; no se genera reporte

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
