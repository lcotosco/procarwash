# TC-042: Bloquear el ingreso desde un dispositivo no reconocido

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 9)
- **Tiempo de ejecución:** 92 ms
- **Trazabilidad:** HU-04 / AC-01
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Lavador activo; equipo no registrado

**Pasos:** 1. Intentar iniciar sesión.

**Datos:** Usuario 40112233

**Resultado esperado:** HTTP 403; no accede

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
