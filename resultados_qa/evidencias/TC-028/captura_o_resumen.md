# TC-028: Rechazar modificación y cancelación tardías

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 80)
- **Tiempo de ejecución:** 94 ms
- **Trazabilidad:** HU-02 / AC-05
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Reserva 2026-12-15 15:00; hora 13:01

**Pasos:** 1. Intentar modificar. 2. Intentar cancelar.

**Datos:** Paquete Completo

**Resultado esperado:** HTTP 422 en ambas; reserva y QR sin cambios

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
