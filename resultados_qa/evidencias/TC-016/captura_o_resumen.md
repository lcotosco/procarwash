# TC-016: Crear reserva y obtener QR

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 7)
- **Tiempo de ejecución:** 198 ms
- **Trazabilidad:** HU-02 / AC-01
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Cliente autenticado; franja 2026-12-15 10:00 libre; lavador Juan Quispe activo

**Pasos:** 1. Elegir fecha y franja. 2. Elegir vehículo, paquete y lavador. 3. Confirmar.

**Datos:** Sedán; Completo; Juan Quispe

**Resultado esperado:** HTTP 201; reserva asignada a Juan Quispe; 1 QR; quedan 2 cupos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
