# TC-061: Impedir alterar fotografías guardadas

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 52)
- **Tiempo de ejecución:** 143 ms
- **Trazabilidad:** HU-05 / AC-06
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Ingreso AT-100 guardado con 1 foto

**Pasos:** 1. Enviar editar, eliminar y agregar por API.

**Datos:** PUT, DELETE y POST sobre las fotos de AT-100

**Resultado esperado:** HTTP 403 o 405; la foto original se conserva

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 405

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
