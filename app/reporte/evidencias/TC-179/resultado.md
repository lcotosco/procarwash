# TC-179: Emitir la boleta con todos sus datos

**Resultado:** Aprobado (140 ms)

**Trazabilidad:** HU-06 / AC-09

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** AT-702 SUV Completo "Listo para recoger" de Ana Pérez (DNI 45678912, placa ABC-123, reserva 10:00); cajero autenticado

**Pasos:** 1. Pagar con el efectivo recibido. 2. Abrir la boleta.

**Datos de Entrada:** Recibido 50.00

**Resultado Esperado:** La boleta incluye número correlativo, fecha y hora, DNI 45678912, placa ABC-123, SUV, Completo, total 40.00, recibido 50.00 y vuelto 10.00

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
