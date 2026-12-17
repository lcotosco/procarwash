# TC-101: Asignar la comisión al lavador tras una reasignación

**Resultado:** Aprobado (143 ms)

**Trazabilidad:** HU-07 / AC-03

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Reserva de Juan Quispe reasignada a Luis Rojas por baja de Juan

**Pasos:** 1. Atender y cobrar la reserva. 2. Generar el reporte del día.

**Datos de Entrada:** Camioneta; Completo; recibido 50.00

**Resultado Esperado:** Comisión 7.50 para Luis Rojas y ninguna para Juan Quispe por esta atención

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
