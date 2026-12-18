# TC-070: Rechazar cobro antes de terminar el lavado

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 84)
- **Tiempo de ejecución:** 110 ms
- **Trazabilidad:** HU-06 / AC-04
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Atención "En secado"

**Pasos:** 1. Intentar pagar.

**Datos:** Recibido 20.00

**Resultado esperado:** HTTP 409 ORDER_NOT_READY; sigue "Pendiente"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
