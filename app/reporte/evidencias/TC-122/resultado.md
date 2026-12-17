# TC-122: Conservar el QR de una reserva reasignada

**Resultado:** Aprobado (125 ms)

**Trazabilidad:** HU-08 / AC-08

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Reserva 2026-12-15 10:00 con QR Q1 de Juan, reasignada a Luis por la baja de Juan; reloj en 10:00

**Pasos:** 1. Escanear Q1. 2. Registrar el ingreso. 3. Consultar la atención.

**Datos de Entrada:** Q1; ABC-123

**Resultado Esperado:** HTTP 200 al escanear; la atención queda asignada a Luis Rojas

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
