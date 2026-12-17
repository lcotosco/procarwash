# TC-016: Crear reserva y obtener QR

**Resultado:** Aprobado (189 ms)

**Trazabilidad:** HU-02 / AC-01

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Cliente autenticado; franja 2026-12-15 10:00 libre; lavador Juan Quispe activo

**Pasos:** 1. Elegir fecha y franja. 2. Elegir vehículo, paquete y lavador. 3. Confirmar.

**Datos de Entrada:** Sedán; Completo; Juan Quispe

**Resultado Esperado:** HTTP 201; reserva asignada a Juan Quispe; 1 QR; quedan 2 cupos

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
