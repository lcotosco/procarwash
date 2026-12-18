# TC-093: Mantener 2 administradores ante bajas simultáneas

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 37)
- **Tiempo de ejecución:** 95 ms
- **Trazabilidad:** HU-08 / AC-06
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** 3 administradores activos

**Pasos:** 1. Dar de baja a dos distintos a la vez.

**Datos:** 2 peticiones simultáneas

**Resultado esperado:** 1 HTTP 200 y 1 HTTP 409; quedan 2

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
