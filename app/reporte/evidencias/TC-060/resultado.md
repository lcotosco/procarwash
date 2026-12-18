# TC-060: Rechazar formato o peso no permitido

**Resultado:** Aprobado (340 ms)

**Trazabilidad:** HU-05 / AC-05

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** QR escaneado; placa ABC-123

**Pasos:** 1. Adjuntar cada archivo.

**Datos de Entrada:** danio.gif de 1 MB; danio.png de 10485761 bytes

**Resultado Esperado:** GIF: HTTP 415; pesado: HTTP 413

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
