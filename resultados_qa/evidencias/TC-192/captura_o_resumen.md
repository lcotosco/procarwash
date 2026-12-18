# TC-192: Revertir la baja completa si falla la reasignación

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 30)
- **Tiempo de ejecución:** 118 ms
- **Trazabilidad:** HU-08 / AC-14
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Juan Quispe sin autos pendientes y con reservas futuras a las 10:00 y a las 11:00; Luis Rojas libre en ambas franjas; falla simulada al reasignar la 2.ª

**Pasos:** 1. Dar de baja a Juan Quispe.

**Datos:** Juan Quispe

**Resultado esperado:** La operación falla (HTTP 5xx); Juan sigue "Activo" con sus sesiones; ambas reservas siguen asignadas a Juan con sus QR; no se envía ninguna notificación

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 500

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
