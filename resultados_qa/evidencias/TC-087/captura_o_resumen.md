# TC-087: Bloquear funciones sin cambiar la clave temporal

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 61)
- **Tiempo de ejecución:** 72 ms
- **Trazabilidad:** HU-08 / AC-04
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Cajero con clave temporal sin cambiar

**Pasos:** 1. Iniciar sesión. 2. Invocar caja.

**Datos:** Usuario 40112266

**Resultado esperado:** HTTP 403 PASSWORD_CHANGE_REQUIRED

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 403

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
