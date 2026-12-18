# TC-121: Reasignar y cancelar varias reservas en una sola baja

**Resultado:** Aprobado (129 ms)

**Trazabilidad:** HU-08 / AC-08

**Tipo:** Positivo

**Técnica:** Tabla de Decisión

**Precondiciones:** Juan sin autos pendientes y con 2 reservas futuras (10:00 y 11:00); Luis libre a las 10:00; nadie libre a las 11:00

**Pasos:** 1. Dar de baja a Juan. 2. Consultar ambas reservas y los avisos.

**Datos de Entrada:** Reservas del 2026-12-15 10:00 y 11:00

**Resultado Esperado:** La de las 10:00 pasa a Luis y la de las 11:00 se cancela con su QR inválido; cada cliente recibe push y SMS con su mensaje

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
