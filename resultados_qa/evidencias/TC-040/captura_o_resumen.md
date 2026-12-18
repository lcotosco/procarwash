# TC-040: Impedir ver la atención de otro cliente

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 48)
- **Tiempo de ejecución:** 94 ms
- **Trazabilidad:** HU-03 / AC-04
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Clientes A y B; B tiene la atención AT-200

**Pasos:** 1. Con la sesión de A consultar AT-200.

**Datos:** GET de la atención AT-200

**Resultado esperado:** HTTP 403 o 404; sin datos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 404

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
