# TC-098: Respetar el límite diario ante reservas simultáneas

**Resultado:** Aprobado (123 ms)

**Trazabilidad:** HU-02 / AC-03

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Cliente con 1 reserva el 2026-12-15 y sesión en 2 dispositivos

**Pasos:** 1. Confirmar a la vez una reserva desde cada dispositivo. 2. Consultar las reservas del día.

**Datos de Entrada:** 16:00 y 17:00 del 2026-12-15

**Resultado Esperado:** Una HTTP 201 y otra HTTP 409 DAILY_LIMIT_REACHED; el cliente queda con 2 reservas

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
