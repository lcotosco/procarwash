# TC-058: Aceptar los máximos de fotos y nota

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 110)
- **Tiempo de ejecución:** 643 ms
- **Trazabilidad:** HU-05 / AC-05
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** QR escaneado; placa ABC-123

**Pasos:** 1. Adjuntar 3 fotos. 2. Escribir nota. 3. Guardar.

**Datos:** 3 PNG de 10485760 bytes; nota de 100 caracteres "A"

**Resultado esperado:** HTTP 201

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
