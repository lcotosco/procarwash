# TC-103: Cancelar justo 2 horas antes

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 142)
- **Tiempo de ejecución:** 83 ms
- **Trazabilidad:** HU-02 / AC-05
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Reserva 2026-12-15 15:00 con QR Q1; hora 13:00

**Pasos:** 1. Cancelar la reserva. 2. Adelantar el reloj a las 15:00 y escanear Q1.

**Datos:** Hora 13:00

**Resultado esperado:** HTTP 200; reserva cancelada; al escanear Q1 se muestra "QR no disponible" y no se crea atención

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
