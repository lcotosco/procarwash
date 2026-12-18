# TC-142: Reenviar los accesos si falla el correo

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 148)
- **Tiempo de ejecución:** 79 ms
- **Trazabilidad:** HU-08 / AC-10
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Servicio de correo caído

**Pasos:** 1. Registrar un lavador. 2. Restablecer el correo. 3. Reenviar la invitación.

**Datos:** DNI 40112233

**Resultado esperado:** Usuario creado con invitación "PENDIENTE_ENVIO"; tras reenviar se envía 1 correo

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
