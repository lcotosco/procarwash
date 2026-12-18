# TC-045: Impedir modificar atención ajena

**Resultado:** Aprobado (302 ms)

**Trazabilidad:** HU-04 / AC-02

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Atención AT-200 asignada a Luis Rojas

**Pasos:** 1. Como Juan Quispe cambiar AT-200.

**Datos de Entrada:** Estado En lavado

**Resultado Esperado:** HTTP 403; sin cambios

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
