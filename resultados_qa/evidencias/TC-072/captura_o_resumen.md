# TC-072: Impedir anular o editar un pago

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 58)
- **Tiempo de ejecución:** 164 ms
- **Trazabilidad:** HU-06 / AC-05
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Pago PG-100 en "Pagado"

**Pasos:** 1. Enviar anulación y edición por API como administrador.

**Datos:** DELETE y PUT sobre PG-100

**Resultado esperado:** HTTP 403 o 405; pago intacto

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 405

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
