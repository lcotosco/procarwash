# TC-174: Buscar la reserva por el documento del cliente

**Resultado:** Aprobado (73 ms)

**Trazabilidad:** HU-05 / AC-08

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Reserva de las 10:00 de Ana Pérez con QR ilegible; recepcionista DNI 40112277 autenticado; reloj 09:55

**Pasos:** 1. Buscar manualmente por documento. 2. Seleccionar la reserva. 3. Guardar la placa.

**Datos de Entrada:** DNI 45678912; placa ABC-123

**Resultado Esperado:** Se encuentra la reserva; la atención queda "En espera"; la búsqueda manual queda registrada con el usuario 40112277

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
