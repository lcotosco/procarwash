# TC-061: Impedir alterar fotografías guardadas

**Resultado:** Aprobado (143 ms)

**Trazabilidad:** HU-05 / AC-06

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Ingreso AT-100 guardado con 1 foto

**Pasos:** 1. Enviar editar, eliminar y agregar por API.

**Datos de Entrada:** PUT, DELETE y POST sobre las fotos de AT-100

**Resultado Esperado:** HTTP 403 o 405; la foto original se conserva

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
