# TC-177: Rechazar un ingreso sin reserva de la aplicación

**Resultado:** Aprobado (81 ms)

**Trazabilidad:** HU-05 / AC-10

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Cliente con DNI 71234570 sin reservas; recepcionista autenticado

**Pasos:** 1. Buscar manualmente por documento. 2. Intentar crear la atención por API sin reserva.

**Datos de Entrada:** DNI 71234570; placa ABC-123

**Resultado Esperado:** La búsqueda no encuentra reservas; la API responde HTTP 422 y no se crea atención

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
