# TC-023: Vender una sola vez el último cupo

**Resultado:** Aprobado (153 ms)

**Trazabilidad:** HU-02 / AC-03

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Franja 10:00 con 2 reservas; solo Pedro Díaz libre; clientes A y B autenticados

**Pasos:** 1. A y B confirman con Pedro Díaz a la vez. 2. Contar las reservas de la franja.

**Datos de Entrada:** 2 peticiones simultáneas

**Resultado Esperado:** Una HTTP 201 y otra HTTP 409 (SLOT_FULL o WASHER_NOT_AVAILABLE); la franja queda con 3

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
