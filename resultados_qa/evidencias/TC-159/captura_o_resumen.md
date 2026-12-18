# TC-159: Conservar la reserva original y su QR si se rechaza la modificación

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 22)
- **Tiempo de ejecución:** 137 ms
- **Trazabilidad:** HU-02 / AC-12
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Franja 2026-12-15 16:00 con 3 reservas; reserva R1 de Ana Pérez a las 10:00 con QR Q1; reloj 2026-12-14 08:00

**Pasos:** 1. Modificar R1 a las 16:00. 2. Consultar R1. 3. Escanear Q1 el 2026-12-15 a las 09:55.

**Datos:** R1 a 16:00

**Resultado esperado:** HTTP 409 SLOT_FULL; R1 sigue a las 10:00; Q1 sigue vigente y se acepta; no se generó ningún QR nuevo

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
