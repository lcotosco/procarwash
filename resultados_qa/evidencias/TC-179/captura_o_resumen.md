# TC-179: Emitir la boleta con todos sus datos

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 102)
- **Tiempo de ejecución:** 135 ms
- **Trazabilidad:** HU-06 / AC-09
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** AT-702 SUV Completo "Listo para recoger" de Ana Pérez (DNI 45678912, placa ABC-123, reserva 10:00); cajero autenticado

**Pasos:** 1. Pagar con el efectivo recibido. 2. Abrir la boleta.

**Datos:** Recibido 50.00

**Resultado esperado:** La boleta incluye número correlativo, fecha y hora, DNI 45678912, placa ABC-123, SUV, Completo, total 40.00, recibido 50.00 y vuelto 10.00

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
