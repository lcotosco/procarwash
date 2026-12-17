# TC-130: Mostrar "No asistió" al cliente

**Resultado:** Aprobado (98 ms)

**Trazabilidad:** HU-02 / AC-07

**Tipo:** Positivo

**Técnica:** Transición de estados

**Precondiciones:** Reserva a las 10:00 sin escaneo; reloj 10:11

**Pasos:** 1. Consultar la reserva en la app del cliente.

**Datos de Entrada:** Reserva 2026-12-15 10:00

**Resultado Esperado:** Estado "No asistió" visible; el cupo de las 10:00 no se vuelve a ofrecer

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
