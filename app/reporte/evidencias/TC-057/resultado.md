# TC-057: Aceptar ingreso sin fotos ni nota

**Resultado:** Aprobado (107 ms)

**Trazabilidad:** HU-05 / AC-05

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** QR escaneado; placa ABC-123

**Pasos:** 1. Guardar sin adjuntos.

**Datos de Entrada:** 0 fotos; nota vacía

**Resultado Esperado:** HTTP 201; marcado "Sin daños visibles"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
