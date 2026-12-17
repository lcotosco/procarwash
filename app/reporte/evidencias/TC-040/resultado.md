# TC-040: Impedir ver la atención de otro cliente

**Resultado:** Aprobado (89 ms)

**Trazabilidad:** HU-03 / AC-04

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Clientes A y B; B tiene la atención AT-200

**Pasos:** 1. Con la sesión de A consultar AT-200.

**Datos de Entrada:** GET de la atención AT-200

**Resultado Esperado:** HTTP 403 o 404; sin datos

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
