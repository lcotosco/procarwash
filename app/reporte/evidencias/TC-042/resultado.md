# TC-042: Bloquear el ingreso desde un dispositivo no reconocido

**Resultado:** Aprobado (107 ms)

**Trazabilidad:** HU-04 / AC-01

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Lavador activo; equipo no registrado

**Pasos:** 1. Intentar iniciar sesión.

**Datos de Entrada:** Usuario 40112233

**Resultado Esperado:** HTTP 403; no accede

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
