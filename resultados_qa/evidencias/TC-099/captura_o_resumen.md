# TC-099: Crear una sola reserva ante doble toque o reintento

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 39)
- **Tiempo de ejecución:** 86 ms
- **Trazabilidad:** HU-02 / AC-01
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Cliente autenticado; franja 10:00 libre

**Pasos:** 1. Confirmar 2 veces seguidas. 2. Reintentar la misma petición.

**Datos:** Misma idempotency_key; Sedán; Básico; Juan Quispe

**Resultado esperado:** 1 sola reserva y 1 QR; los reintentos devuelven la primera respuesta

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
