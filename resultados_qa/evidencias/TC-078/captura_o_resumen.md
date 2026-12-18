# TC-078: Excluir atenciones no pagadas

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 59)
- **Tiempo de ejecución:** 218 ms
- **Trazabilidad:** HU-07 / AC-03
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** 1 pago de 30.00 y 1 atención "Pendiente" de 50.00 el 2026-12-09

**Pasos:** 1. Generar el reporte.

**Datos:** Rango 2026-12-09

**Resultado esperado:** Ventas 30.00; comisión 3.00

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
