# TC-202: Mantener el bloqueo del trabajador pasada 1 hora

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 170)
- **Tiempo de ejecución:** 70 ms
- **Trazabilidad:** HU-08 / AC-12
- **Tipo / técnica:** Negativo / BVA

**Precondiciones:** Cajero DNI 40112267 (clave ***) bloqueado a las 08:00 tras 3 intentos fallidos; reloj controlado; tablet reconocida

**Pasos:** 1. Con el reloj en 09:00:01 iniciar sesión con la clave correcta. 2. Con el reloj en 2026-12-18 08:00 iniciar sesión con la clave correcta.

**Datos:** DNI 40112267; clave ***

**Resultado esperado:** [1] y [2]: HTTP 423 "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"; el bloqueo no vence con el tiempo y solo se levanta al restablecer la clave el administrador

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
