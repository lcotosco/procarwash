# TC-094: Revocar la sesión al dar de baja

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 14)
- **Tiempo de ejecución:** 85 ms
- **Trazabilidad:** HU-08 / AC-07
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Cajero con sesión abierta

**Pasos:** 1. Cambiarlo a "Inactivo". 2. El cajero hace otra petición.

**Datos:** Usuario 40112266

**Resultado esperado:** HTTP 401; tampoco puede iniciar sesión

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 401

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
