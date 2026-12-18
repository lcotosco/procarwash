# TC-031: Marcar inasistencia después de 10 minutos

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 108)
- **Tiempo de ejecución:** 86 ms
- **Trazabilidad:** HU-02 / AC-07
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Reserva 10:00 con Juan Quispe sin escaneo; es la única de la franja; acceso de QA a la base de datos

**Pasos:** 1. Fijar el reloj en 10:11. 2. Consultar la reserva. 3. Consultar en la base de datos la ocupación de la franja. 4. Enviar por API una reserva a esa franja con Juan Quispe.

**Datos:** Hora 10:11

**Resultado esperado:** Estado "No asistió"; la franja sigue con 1 cupo ocupado (no se libera); la reserva por API da HTTP 422 y no se crea

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
