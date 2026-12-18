# TC-060: Rechazar formato o peso no permitido

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 140)
- **Tiempo de ejecución:** 340 ms
- **Trazabilidad:** HU-05 / AC-05
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** QR escaneado; placa ABC-123

**Pasos:** 1. Adjuntar cada archivo.

**Datos:** danio.gif de 1 MB; danio.png de 10485761 bytes

**Resultado esperado:** GIF: HTTP 415; pesado: HTTP 413

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 413, 415

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
