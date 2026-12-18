# TC-012: Rechazar contraseña incorrecta

**Resultado:** Aprobado (39 ms)

**Trazabilidad:** HU-01 / AC-07

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Cliente DNI 45678912 con clave Lava@202

**Pasos:** 1. Ingresar número y clave errada. 2. Iniciar sesión.

**Datos de Entrada:** DNI 45678912; Lava@999

**Resultado Esperado:** HTTP 401; no inicia sesión; el mensaje no indica qué dato falló

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
