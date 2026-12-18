# TC-129: Ofrecer otra franja si no hay lavador libre

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 146)
- **Tiempo de ejecución:** 55 ms
- **Trazabilidad:** HU-02 / AC-04
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Un solo lavador activo, Juan Quispe, con reserva el 2026-12-15 10:00; la franja tiene 1 reserva y 2 cupos; otro cliente autenticado

**Pasos:** 1. Abrir la lista de lavadores de la franja. 2. Intentar confirmar la reserva.

**Datos:** Sedán; Básico; franja 2026-12-15 10:00

**Resultado esperado:** La lista no tiene lavadores seleccionables; la confirmación da HTTP 409 NO_WASHER_AVAILABLE; sin QR; la app ofrece elegir otra franja

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
