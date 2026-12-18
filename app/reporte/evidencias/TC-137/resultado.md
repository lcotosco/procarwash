# TC-137: Reimprimir la boleta sin anular el pago

**Resultado:** Aprobado (223 ms)

**Trazabilidad:** HU-06 / AC-06

**Tipo:** Positivo

**Técnica:** EP

**Precondiciones:** Pago registrado y la impresión falló

**Pasos:** 1. Solicitar la reimpresión de la boleta.

**Datos de Entrada:** Atención pagada S/ 40.00

**Resultado Esperado:** La boleta se emite otra vez con el mismo número; el pago sigue "Pagado" y no se duplica

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
