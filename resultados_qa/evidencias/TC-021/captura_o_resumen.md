# TC-021: Rechazar la tercera reserva diaria del cliente

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 135)
- **Tiempo de ejecución:** 94 ms
- **Trazabilidad:** HU-02 / AC-03
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Cliente con 2 reservas el 2026-12-15; franja 16:00 libre

**Pasos:** 1. Intentar una tercera reserva ese día.

**Datos:** Sedán; Básico; 16:00

**Resultado esperado:** HTTP 409 DAILY_LIMIT_REACHED

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
