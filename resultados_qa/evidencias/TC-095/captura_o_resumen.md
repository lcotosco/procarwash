# TC-095: Reactivar un usuario inactivo

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 89)
- **Tiempo de ejecución:** 101 ms
- **Trazabilidad:** HU-08 / AC-07
- **Tipo / técnica:** Positivo / EP

**Precondiciones:** Cajero "Inactivo" que tenía la clave ***

**Pasos:** 1. Administrador lo cambia a "Activo". 2. Iniciar sesión con la clave anterior. 3. Iniciar sesión con la clave temporal recibida.

**Datos:** Usuario 40112266

**Resultado esperado:** Reactivación HTTP 200 y se emite una clave temporal; la clave anterior da HTTP 401; con la temporal ingresa y debe cambiarla

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
