# TC-077: Calcular las comisiones por tipo de vehículo

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 12)
- **Tiempo de ejecución:** 540 ms
- **Trazabilidad:** HU-07 / AC-03
- **Tipo / técnica:** Positivo / Tabla de Decisión

**Precondiciones:** 6 pagos del 2026-12-09, uno por tarifa, de Juan Quispe

**Pasos:** 1. Generar el reporte.

**Datos:** 15, 30, 20, 40, 25 y 50 soles

**Resultado esperado:** Comisiones 1.50, 3.00, 2.40, 4.80, 3.75, 7.50; total 22.95

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
