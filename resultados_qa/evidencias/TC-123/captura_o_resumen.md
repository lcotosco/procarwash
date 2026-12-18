# TC-123: Bloquear la cuenta tras 3 intentos fallidos

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 20)
- **Tiempo de ejecución:** 119 ms
- **Trazabilidad:** HU-01 / AC-10
- **Tipo / técnica:** Negativo / Transición de estados

**Precondiciones:** Cliente registrado, DNI 45678912

**Pasos:** 1. Iniciar sesión 3 veces con clave incorrecta. 2. Intentar un 4.º inicio con la clave correcta.

**Datos:** DNI 45678912; clave incorrecta Lava@999; clave correcta ***

**Resultado esperado:** Intentos 1 a 3: HTTP 401 con mensaje genérico. 4.º intento: HTTP 423 y "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
