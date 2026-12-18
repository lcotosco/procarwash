# TC-023: Vender una sola vez el último cupo

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 1)
- **Tiempo de ejecución:** 164 ms
- **Trazabilidad:** HU-02 / AC-03
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Franja 10:00 con 2 reservas; solo Pedro Díaz libre; clientes A y B autenticados

**Pasos:** 1. A y B confirman con Pedro Díaz a la vez. 2. Contar las reservas de la franja.

**Datos:** 2 peticiones simultáneas

**Resultado esperado:** Una HTTP 201 y otra HTTP 409 (SLOT_FULL o WASHER_NOT_AVAILABLE); la franja queda con 3

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
