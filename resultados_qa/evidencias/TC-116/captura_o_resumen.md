# TC-116: Rechazar mover una reserva a una fecha con el límite diario

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 112)
- **Tiempo de ejecución:** 115 ms
- **Trazabilidad:** HU-02 / AC-03
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Cliente con 1 reserva el 2026-12-15 10:00 (QR Q1) y 2 reservas el 2026-12-16; franja 2026-12-16 16:00 libre

**Pasos:** 1. Modificar la reserva del 15 a la nueva fecha. 2. Consultar las reservas.

**Datos:** 2026-12-16 16:00

**Resultado esperado:** HTTP 409 DAILY_LIMIT_REACHED; quedan 2 reservas el 16 y la del 15 con Q1 sin cambios

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
