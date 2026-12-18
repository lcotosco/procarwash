# TC-192: Revertir la baja completa si falla la reasignación

**Resultado:** Aprobado (118 ms)

**Trazabilidad:** HU-08 / AC-14

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Juan Quispe sin autos pendientes y con reservas futuras a las 10:00 y a las 11:00; Luis Rojas libre en ambas franjas; falla simulada al reasignar la 2.ª

**Pasos:** 1. Dar de baja a Juan Quispe.

**Datos de Entrada:** Juan Quispe

**Resultado Esperado:** La operación falla (HTTP 5xx); Juan sigue "Activo" con sus sesiones; ambas reservas siguen asignadas a Juan con sus QR; no se envía ninguna notificación

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
