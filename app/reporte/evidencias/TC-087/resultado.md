# TC-087: Bloquear funciones sin cambiar la clave temporal

**Resultado:** Aprobado (81 ms)

**Trazabilidad:** HU-08 / AC-04

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Cajero con clave temporal sin cambiar

**Pasos:** 1. Iniciar sesión. 2. Invocar caja.

**Datos de Entrada:** Usuario 40112266

**Resultado Esperado:** HTTP 403 PASSWORD_CHANGE_REQUIRED

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
