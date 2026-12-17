# TC-058: Aceptar los máximos de fotos y nota

**Resultado:** Aprobado (502 ms)

**Trazabilidad:** HU-05 / AC-05

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** QR escaneado; placa ABC-123

**Pasos:** 1. Adjuntar 3 fotos. 2. Escribir nota. 3. Guardar.

**Datos de Entrada:** 3 PNG de 10485760 bytes; nota de 100 caracteres "A"

**Resultado Esperado:** HTTP 201

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
