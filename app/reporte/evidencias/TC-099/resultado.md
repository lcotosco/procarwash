# TC-099: Crear una sola reserva ante doble toque o reintento

**Resultado:** Aprobado (100 ms)

**Trazabilidad:** HU-02 / AC-01

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Cliente autenticado; franja 10:00 libre

**Pasos:** 1. Confirmar 2 veces seguidas. 2. Reintentar la misma petición.

**Datos de Entrada:** Misma idempotency_key; Sedán; Básico; Juan Quispe

**Resultado Esperado:** 1 sola reserva y 1 QR; los reintentos devuelven la primera respuesta

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
