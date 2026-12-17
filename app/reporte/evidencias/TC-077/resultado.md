# TC-077: Calcular las comisiones por tipo de vehículo

**Resultado:** Aprobado (514 ms)

**Trazabilidad:** HU-07 / AC-03

**Tipo:** Positivo

**Técnica:** Tabla de Decisión

**Precondiciones:** 6 pagos del 2026-12-09, uno por tarifa, de Juan Quispe

**Pasos:** 1. Generar el reporte.

**Datos de Entrada:** 15, 30, 20, 40, 25 y 50 soles

**Resultado Esperado:** Comisiones 1.50, 3.00, 2.40, 4.80, 3.75, 7.50; total 22.95

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
