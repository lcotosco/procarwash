# TC-148: Cerrar las sesiones abiertas al cambiar la contraseña

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 21)
- **Tiempo de ejecución:** 71 ms
- **Trazabilidad:** HU-01 / AC-13
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Ana Pérez con 2 sesiones abiertas (token T1 en el celular A y T2 en el celular B)

**Pasos:** 1. Solicitar recuperación. 2. Cambiar la clave con el enlace. 3. Consultar las reservas con T1 y con T2. 4. Iniciar sesión con la clave nueva.

**Datos:** Clave nueva Nueva@27; T1; T2

**Resultado esperado:** HTTP 401 con T1 y con T2; el inicio de sesión con Nueva@27 devuelve HTTP 200 con un token nuevo

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 202, 401

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
