# TC-174: Buscar la reserva por el documento del cliente

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 99)
- **Tiempo de ejecución:** 70 ms
- **Trazabilidad:** HU-05 / AC-08
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Reserva de las 10:00 de Ana Pérez con QR ilegible; recepcionista DNI 40112277 autenticado; reloj 09:55

**Pasos:** 1. Buscar manualmente por documento. 2. Seleccionar la reserva. 3. Guardar la placa.

**Datos:** DNI 45678912; placa ABC-123

**Resultado esperado:** Se encuentra la reserva; la atención queda "En espera"; la búsqueda manual queda registrada con el usuario 40112277

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
