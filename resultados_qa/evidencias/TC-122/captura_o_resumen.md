# TC-122: Conservar el QR de una reserva reasignada

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 94)
- **Tiempo de ejecución:** 94 ms
- **Trazabilidad:** HU-08 / AC-08
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Reserva 2026-12-15 10:00 con QR Q1 de Juan, reasignada a Luis por la baja de Juan; reloj en 10:00

**Pasos:** 1. Escanear Q1. 2. Registrar el ingreso. 3. Consultar la atención.

**Datos:** Q1; ABC-123

**Resultado esperado:** HTTP 200 al escanear; la atención queda asignada a Luis Rojas

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
