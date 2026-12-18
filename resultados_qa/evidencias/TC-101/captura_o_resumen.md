# TC-101: Asignar la comisión al lavador tras una reasignación

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 16)
- **Tiempo de ejecución:** 126 ms
- **Trazabilidad:** HU-07 / AC-03
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Reserva de Juan Quispe reasignada a Luis Rojas por baja de Juan

**Pasos:** 1. Atender y cobrar la reserva. 2. Generar el reporte del día.

**Datos:** Camioneta; Completo; recibido 50.00

**Resultado esperado:** Comisión 7.50 para Luis Rojas y ninguna para Juan Quispe por esta atención

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
