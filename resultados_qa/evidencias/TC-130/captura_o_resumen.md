# TC-130: Mostrar "No asistió" al cliente

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 190)
- **Tiempo de ejecución:** 75 ms
- **Trazabilidad:** HU-02 / AC-07
- **Tipo / técnica:** Positivo / Transición de estados

**Precondiciones:** Reserva a las 10:00 sin escaneo; reloj 10:11

**Pasos:** 1. Consultar la reserva en la app del cliente.

**Datos:** Reserva 2026-12-15 10:00

**Resultado esperado:** Estado "No asistió" visible; el cupo de las 10:00 no se vuelve a ofrecer

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
