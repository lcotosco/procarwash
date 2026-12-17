# TC-093: Mantener 2 administradores ante bajas simultáneas

**Resultado:** Aprobado (77 ms)

**Trazabilidad:** HU-08 / AC-06

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** 3 administradores activos

**Pasos:** 1. Dar de baja a dos distintos a la vez.

**Datos de Entrada:** 2 peticiones simultáneas

**Resultado Esperado:** 1 HTTP 200 y 1 HTTP 409; quedan 2

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
