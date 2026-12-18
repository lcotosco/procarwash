# TC-189: Bloquear al trabajador tras 3 intentos fallidos

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 68)
- **Tiempo de ejecución:** 107 ms
- **Trazabilidad:** HU-08 / AC-12
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Cajeros activos con clave propia ***: DNI 40112266 y DNI 40112267; tablet reconocida

**Pasos:** 1. Con 40112266 fallar 2 veces y luego iniciar con la clave correcta. 2. Con 40112267 fallar 3 veces y luego iniciar con la clave correcta.

**Datos:** Clave errada Caja@99; clave correcta ***

**Resultado esperado:** [1] HTTP 200 y el contador vuelve a 0; [2] HTTP 423 "Cuenta bloqueada. Vuelve a intentarlo en 1 hora" aunque la clave sea correcta

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
