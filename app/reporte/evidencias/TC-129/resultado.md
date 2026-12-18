# TC-129: Ofrecer otra franja si no hay lavador libre

**Resultado:** Aprobado (55 ms)

**Trazabilidad:** HU-02 / AC-04

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Un solo lavador activo, Juan Quispe, con reserva el 2026-12-15 10:00; la franja tiene 1 reserva y 2 cupos; otro cliente autenticado

**Pasos:** 1. Abrir la lista de lavadores de la franja. 2. Intentar confirmar la reserva.

**Datos de Entrada:** Sedán; Básico; franja 2026-12-15 10:00

**Resultado Esperado:** La lista no tiene lavadores seleccionables; la confirmación da HTTP 409 NO_WASHER_AVAILABLE; sin QR; la app ofrece elegir otra franja

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
