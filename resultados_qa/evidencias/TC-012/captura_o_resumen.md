# TC-012: Rechazar contraseña incorrecta

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 128)
- **Tiempo de ejecución:** 39 ms
- **Trazabilidad:** HU-01 / AC-07
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Cliente DNI 45678912 con clave ***

**Pasos:** 1. Ingresar número y clave errada. 2. Iniciar sesión.

**Datos:** DNI 45678912; Lava@999

**Resultado esperado:** HTTP 401; no inicia sesión; el mensaje no indica qué dato falló

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
