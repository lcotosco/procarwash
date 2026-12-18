# TC-121: Reasignar y cancelar varias reservas en una sola baja

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 93)
- **Tiempo de ejecución:** 129 ms
- **Trazabilidad:** HU-08 / AC-08
- **Tipo / técnica:** Positivo / Tabla de Decisión

**Precondiciones:** Juan sin autos pendientes y con 2 reservas futuras (10:00 y 11:00); Luis libre a las 10:00; nadie libre a las 11:00

**Pasos:** 1. Dar de baja a Juan. 2. Consultar ambas reservas y los avisos.

**Datos:** Reservas del 2026-12-15 10:00 y 11:00

**Resultado esperado:** La de las 10:00 pasa a Luis y la de las 11:00 se cancela con su QR inválido; cada cliente recibe push y SMS con su mensaje

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
