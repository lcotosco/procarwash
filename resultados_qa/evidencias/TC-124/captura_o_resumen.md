# TC-124: Reiniciar el contador de intentos con un inicio exitoso

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 143)
- **Tiempo de ejecución:** 105 ms
- **Trazabilidad:** HU-01 / AC-10
- **Tipo / técnica:** Positivo / Transición de estados

**Precondiciones:** Cliente registrado con 2 intentos fallidos

**Pasos:** 1. Iniciar sesión con la clave correcta. 2. Fallar 2 veces más. 3. Iniciar con la clave correcta.

**Datos:** DNI 45678912; clave *** y Lava@999

**Resultado esperado:** HTTP 200 en los pasos 1 y 3; la cuenta no se bloquea

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
