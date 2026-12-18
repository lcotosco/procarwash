# TC-026: Asignar un lavador una sola vez ante concurrencia

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 2)
- **Tiempo de ejecución:** 118 ms
- **Trazabilidad:** HU-02 / AC-04
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Juan Quispe libre 10:00; clientes A y B

**Pasos:** 1. A y B confirman a Juan Quispe a la vez.

**Datos:** 2 peticiones simultáneas

**Resultado esperado:** Una HTTP 201 y otra HTTP 409; 1 sola asignación

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
