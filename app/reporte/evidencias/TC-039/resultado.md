# TC-039: No duplicar el aviso ante reprocesos

**Resultado:** Aprobado (68 ms)

**Trazabilidad:** HU-03 / AC-03

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Push permitido; atención "En secado"

**Pasos:** 1. Procesar 2 veces el evento de finalización.

**Datos de Entrada:** Mismo ID de evento

**Resultado Esperado:** El cliente recibe exactamente 1 aviso

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
