# TC-031: Marcar inasistencia después de 10 minutos

**Resultado:** Aprobado (79 ms)

**Trazabilidad:** HU-02 / AC-07

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Reserva 10:00 con Juan Quispe sin escaneo; es la única de la franja; acceso de QA a la base de datos

**Pasos:** 1. Fijar el reloj en 10:11. 2. Consultar la reserva. 3. Consultar en la base de datos la ocupación de la franja. 4. Enviar por API una reserva a esa franja con Juan Quispe.

**Datos de Entrada:** Hora 10:11

**Resultado Esperado:** Estado "No asistió"; la franja sigue con 1 cupo ocupado (no se libera); la reserva por API da HTTP 422 y no se crea

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
