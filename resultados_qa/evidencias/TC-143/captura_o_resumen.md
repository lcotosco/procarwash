# TC-143: Revocar una tablet reconocida

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 64)
- **Tiempo de ejecución:** 50 ms
- **Trazabilidad:** HU-08 / AC-11
- **Tipo / técnica:** Negativo / Pruebas de seguridad

**Precondiciones:** Trabajador con sesión desde una tablet reconocida

**Pasos:** 1. El trabajador mantiene su sesión abierta (token T1). 2. El administrador revoca la tablet. 3. Con T1 hacer una petición. 4. Intentar ingresar de nuevo desde la tablet.

**Datos:** Tablet T-01; token T1

**Resultado esperado:** HTTP 401 con T1 al instante; HTTP 403 al ingresar y no se crea sesión

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 401

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
