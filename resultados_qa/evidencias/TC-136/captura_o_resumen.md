# TC-136: Impedir alterar las notas guardadas

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 95)
- **Tiempo de ejecución:** 69 ms
- **Trazabilidad:** HU-05 / AC-06
- **Tipo / técnica:** Negativo / Pruebas de seguridad

**Precondiciones:** Ingreso guardado con nota

**Pasos:** 1. Intentar editar la nota. 2. Intentar eliminarla.

**Datos:** Nota "Rayón puerta izquierda"

**Resultado esperado:** HTTP 403 o 405 en ambos; la nota no cambia

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 405

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
