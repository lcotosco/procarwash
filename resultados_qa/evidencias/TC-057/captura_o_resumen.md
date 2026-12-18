# TC-057: Aceptar ingreso sin fotos ni nota

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 179)
- **Tiempo de ejecución:** 107 ms
- **Trazabilidad:** HU-05 / AC-05
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** QR escaneado; placa ABC-123

**Pasos:** 1. Guardar sin adjuntos.

**Datos:** 0 fotos; nota vacía

**Resultado esperado:** HTTP 201; marcado "Sin daños visibles"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
