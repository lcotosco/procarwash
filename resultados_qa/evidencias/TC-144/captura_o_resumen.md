# TC-144: Levantar el bloqueo pasada 1 hora

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 114)
- **Tiempo de ejecución:** 62 ms
- **Trazabilidad:** HU-01 / AC-12
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Cuenta de Ana Pérez (DNI 45678912, clave ***) bloqueada a las 08:00 tras 3 intentos fallidos; reloj controlado

**Pasos:** 1. Con el reloj en 08:59:59 iniciar sesión con la clave correcta. 2. Con el reloj en 09:00:01 iniciar sesión con la clave correcta.

**Datos:** DNI 45678912; clave ***

**Resultado esperado:** [1] HTTP 423 "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"; [2] HTTP 200 y el contador de intentos vuelve a 0

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
