# TC-089: Restablecer clave por el administrador

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 87)
- **Tiempo de ejecución:** 122 ms
- **Trazabilidad:** HU-08 / AC-05
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Recepcionista activo que olvidó su clave

**Pasos:** 1. Administrador restablece. 2. Trabajador ingresa con la temporal.

**Datos:** Usuario 40112277

**Resultado esperado:** Ingresa y debe cambiarla; la anterior ya no funciona

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
