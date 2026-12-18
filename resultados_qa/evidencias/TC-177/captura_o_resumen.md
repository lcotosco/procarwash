# TC-177: Rechazar un ingreso sin reserva de la aplicación

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 101)
- **Tiempo de ejecución:** 81 ms
- **Trazabilidad:** HU-05 / AC-10
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Cliente con DNI 71234570 sin reservas; recepcionista autenticado

**Pasos:** 1. Buscar manualmente por documento. 2. Intentar crear la atención por API sin reserva.

**Datos:** DNI 71234570; placa ABC-123

**Resultado esperado:** La búsqueda no encuentra reservas; la API responde HTTP 422 y no se crea atención

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
