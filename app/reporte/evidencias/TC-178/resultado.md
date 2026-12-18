# TC-178: Ubicar la atención a cobrar por placa y hora de reserva

**Resultado:** Aprobado (136 ms)

**Trazabilidad:** HU-06 / AC-08

**Tipo:** Positivo

**Técnica:** EP

**Precondiciones:** Cajero autenticado; AT-700 (placa ABC-123, reserva 10:00) y AT-701 (placa XYZ-789, reserva 11:00) en "Listo para recoger"

**Pasos:** 1. Buscar por placa y hora de AT-700. 2. Buscar por la placa de AT-701 con la hora 10:00.

**Datos de Entrada:** ABC-123 y 10:00; XYZ-789 y 10:00

**Resultado Esperado:** La 1.ª búsqueda devuelve solo AT-700 con su monto; la 2.ª no devuelve resultados porque la hora no coincide

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
