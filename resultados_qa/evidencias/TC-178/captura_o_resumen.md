# TC-178: Ubicar la atención a cobrar por placa y hora de reserva

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 186)
- **Tiempo de ejecución:** 136 ms
- **Trazabilidad:** HU-06 / AC-08
- **Tipo / técnica:** Positivo / EP

**Precondiciones:** Cajero autenticado; AT-700 (placa ABC-123, reserva 10:00) y AT-701 (placa XYZ-789, reserva 11:00) en "Listo para recoger"

**Pasos:** 1. Buscar por placa y hora de AT-700. 2. Buscar por la placa de AT-701 con la hora 10:00.

**Datos:** ABC-123 y 10:00; XYZ-789 y 10:00

**Resultado esperado:** La 1.ª búsqueda devuelve solo AT-700 con su monto; la 2.ª no devuelve resultados porque la hora no coincide

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
