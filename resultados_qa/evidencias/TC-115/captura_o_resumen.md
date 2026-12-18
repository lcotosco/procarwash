# TC-115: Rechazar modificación a franja llena o lavador ocupado

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 40)
- **Tiempo de ejecución:** 189 ms
- **Trazabilidad:** HU-02 / AC-04
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Cliente con reserva 2026-12-15 10:00 y QR Q1; franja 11:00 con 3 reservas; franja 12:00 con Juan Quispe ocupado; reloj en 07:00

**Pasos:** 1. Modificar a las 11:00. 2. Modificar a las 12:00 con Juan Quispe. 3. Consultar la reserva.

**Datos:** [1] 11:00; [2] 12:00 con Juan Quispe

**Resultado esperado:** [1] HTTP 409 SLOT_FULL; [2] HTTP 409 WASHER_NOT_AVAILABLE; la reserva original y Q1 siguen vigentes

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
