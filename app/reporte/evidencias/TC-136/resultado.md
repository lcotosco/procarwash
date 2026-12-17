# TC-136: Impedir alterar las notas guardadas

**Resultado:** Aprobado (76 ms)

**Trazabilidad:** HU-05 / AC-06

**Tipo:** Negativo

**Técnica:** Pruebas de seguridad

**Precondiciones:** Ingreso guardado con nota

**Pasos:** 1. Intentar editar la nota. 2. Intentar eliminarla.

**Datos de Entrada:** Nota "Rayón puerta izquierda"

**Resultado Esperado:** HTTP 403 o 405 en ambos; la nota no cambia

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
