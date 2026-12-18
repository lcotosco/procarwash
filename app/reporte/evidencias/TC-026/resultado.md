# TC-026: Asignar un lavador una sola vez ante concurrencia

**Resultado:** Aprobado (118 ms)

**Trazabilidad:** HU-02 / AC-04

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Juan Quispe libre 10:00; clientes A y B

**Pasos:** 1. A y B confirman a Juan Quispe a la vez.

**Datos de Entrada:** 2 peticiones simultáneas

**Resultado Esperado:** Una HTTP 201 y otra HTTP 409; 1 sola asignación

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
