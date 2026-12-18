# TC-011: Iniciar sesión con credenciales correctas

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 127)
- **Tiempo de ejecución:** 47 ms
- **Trazabilidad:** HU-01 / AC-07
- **Tipo / técnica:** Positivo / EP

**Precondiciones:** Cliente DNI 45678912 con clave ***

**Pasos:** 1. Elegir DNI. 2. Ingresar número y clave. 3. Iniciar sesión.

**Datos:** DNI 45678912; ***

**Resultado esperado:** HTTP 200; ingresa sin pedir segundo factor

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
