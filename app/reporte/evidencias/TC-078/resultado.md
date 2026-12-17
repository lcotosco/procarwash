# TC-078: Excluir atenciones no pagadas

**Resultado:** Aprobado (180 ms)

**Trazabilidad:** HU-07 / AC-03

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** 1 pago de 30.00 y 1 atención "Pendiente" de 50.00 el 2026-12-09

**Pasos:** 1. Generar el reporte.

**Datos de Entrada:** Rango 2026-12-09

**Resultado Esperado:** Ventas 30.00; comisión 3.00

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
