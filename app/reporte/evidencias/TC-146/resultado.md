# TC-146: Enviar un correo de aviso al bloquearse la cuenta

**Resultado:** Aprobado (48 ms)

**Trazabilidad:** HU-01 / AC-12

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Cuenta de Ana Pérez activa con clave Lava@202; proveedor de correo simulado

**Pasos:** 1. Fallar 3 veces el inicio de sesión. 2. Intentar una 4.ª vez. 3. Consultar la bandeja simulada.

**Datos de Entrada:** DNI 45678912; clave errada Lava@999 (3 veces)

**Resultado Esperado:** El 4.º intento da HTTP 423; se envía 1 correo a ana.perez@dominio.com avisando del bloqueo y no se envía ningún otro

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
