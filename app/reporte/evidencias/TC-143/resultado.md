# TC-143: Revocar una tablet reconocida

**Resultado:** Aprobado (63 ms)

**Trazabilidad:** HU-08 / AC-11

**Tipo:** Negativo

**Técnica:** Pruebas de seguridad

**Precondiciones:** Trabajador con sesión desde una tablet reconocida

**Pasos:** 1. El trabajador mantiene su sesión abierta (token T1). 2. El administrador revoca la tablet. 3. Con T1 hacer una petición. 4. Intentar ingresar de nuevo desde la tablet.

**Datos de Entrada:** Tablet T-01; token T1

**Resultado Esperado:** HTTP 401 con T1 al instante; HTTP 403 al ingresar y no se crea sesión

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
