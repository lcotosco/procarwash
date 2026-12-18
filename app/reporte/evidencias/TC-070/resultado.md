# TC-070: Rechazar cobro antes de terminar el lavado

**Resultado:** Aprobado (110 ms)

**Trazabilidad:** HU-06 / AC-04

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Atención "En secado"

**Pasos:** 1. Intentar pagar.

**Datos de Entrada:** Recibido 20.00

**Resultado Esperado:** HTTP 409 ORDER_NOT_READY; sigue "Pendiente"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
