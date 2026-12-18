# TC-098: Respetar el límite diario ante reservas simultáneas

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 38)
- **Tiempo de ejecución:** 123 ms
- **Trazabilidad:** HU-02 / AC-03
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Cliente con 1 reserva el 2026-12-15 y sesión en 2 dispositivos

**Pasos:** 1. Confirmar a la vez una reserva desde cada dispositivo. 2. Consultar las reservas del día.

**Datos:** 16:00 y 17:00 del 2026-12-15

**Resultado esperado:** Una HTTP 201 y otra HTTP 409 DAILY_LIMIT_REACHED; el cliente queda con 2 reservas

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
