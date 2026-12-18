# TC-072: Impedir anular o editar un pago

**Resultado:** Aprobado (164 ms)

**Trazabilidad:** HU-06 / AC-05

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Pago PG-100 en "Pagado"

**Pasos:** 1. Enviar anulación y edición por API como administrador.

**Datos de Entrada:** DELETE y PUT sobre PG-100

**Resultado Esperado:** HTTP 403 o 405; pago intacto

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
