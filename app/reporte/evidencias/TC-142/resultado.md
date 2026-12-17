# TC-142: Reenviar los accesos si falla el correo

**Resultado:** Aprobado (63 ms)

**Trazabilidad:** HU-08 / AC-10

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Servicio de correo caído

**Pasos:** 1. Registrar un lavador. 2. Restablecer el correo. 3. Reenviar la invitación.

**Datos de Entrada:** DNI 40112233

**Resultado Esperado:** Usuario creado con invitación "PENDIENTE_ENVIO"; tras reenviar se envía 1 correo

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
