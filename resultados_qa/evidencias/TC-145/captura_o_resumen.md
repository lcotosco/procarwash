# TC-145: Levantar el bloqueo al cambiar la contraseña con el enlace

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 41)
- **Tiempo de ejecución:** 74 ms
- **Trazabilidad:** HU-01 / AC-12
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Cuenta de Ana Pérez bloqueada hace 10 minutos; correo ana.perez@dominio.com registrado

**Pasos:** 1. Solicitar recuperación con el correo. 2. Abrir el enlace recibido y guardar la clave nueva. 3. Iniciar sesión con la clave nueva.

**Datos:** ana.perez@dominio.com; clave nueva Nueva@27

**Resultado esperado:** HTTP 200 al iniciar sesión sin esperar 1 hora; contador de intentos en 0

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 202

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
