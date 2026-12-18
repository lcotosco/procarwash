# TC-028: Rechazar modificación y cancelación tardías

**Resultado:** Aprobado (94 ms)

**Trazabilidad:** HU-02 / AC-05

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Reserva 2026-12-15 15:00; hora 13:01

**Pasos:** 1. Intentar modificar. 2. Intentar cancelar.

**Datos de Entrada:** Paquete Completo

**Resultado Esperado:** HTTP 422 en ambas; reserva y QR sin cambios

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
