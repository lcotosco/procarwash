# TC-082: Rechazar alta con cero o dos roles

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 159)
- **Tiempo de ejecución:** 59 ms
- **Trazabilidad:** HU-08 / AC-01
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Administrador autenticado; DNI 40112244 sin registrar

**Pasos:** 1. Enviar sin rol. 2. Enviar con dos roles.

**Datos:** roles=[] y roles=[Cajero, Lavador]

**Resultado esperado:** HTTP 422 en ambos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
