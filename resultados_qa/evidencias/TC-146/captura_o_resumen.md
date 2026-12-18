# TC-146: Enviar un correo de aviso al bloquearse la cuenta

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 149)
- **Tiempo de ejecución:** 48 ms
- **Trazabilidad:** HU-01 / AC-12
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Cuenta de Ana Pérez activa con clave ***; proveedor de correo simulado

**Pasos:** 1. Fallar 3 veces el inicio de sesión. 2. Intentar una 4.ª vez. 3. Consultar la bandeja simulada.

**Datos:** DNI 45678912; clave errada Lava@999 (3 veces)

**Resultado esperado:** El 4.º intento da HTTP 423; se envía 1 correo a ana.perez@dominio.com avisando del bloqueo y no se envía ningún otro

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
