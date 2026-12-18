# TC-019: Aceptar la tercera reserva de una franja

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 78)
- **Tiempo de ejecución:** 205 ms
- **Trazabilidad:** HU-02 / AC-03
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Franja 2026-12-15 10:00 con 2 reservas; lavador Luis Rojas libre

**Pasos:** 1. Reservar con Luis Rojas. 2. Confirmar.

**Datos:** SUV; Básico

**Resultado esperado:** HTTP 201; la franja queda sin cupos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
