# TC-021: Rechazar la tercera reserva diaria del cliente

**Resultado:** Aprobado (94 ms)

**Trazabilidad:** HU-02 / AC-03

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Cliente con 2 reservas el 2026-12-15; franja 16:00 libre

**Pasos:** 1. Intentar una tercera reserva ese día.

**Datos de Entrada:** Sedán; Básico; 16:00

**Resultado Esperado:** HTTP 409 DAILY_LIMIT_REACHED

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
