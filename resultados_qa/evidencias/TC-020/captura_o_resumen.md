# TC-020: Rechazar la cuarta reserva de una franja

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 79)
- **Tiempo de ejecución:** 1839 ms
- **Trazabilidad:** HU-02 / AC-03
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Franja 2026-12-15 10:00 con 3 reservas (Juan Quispe, Luis Rojas y Pedro Díaz); cuarto lavador activo y libre, Mario Torres

**Pasos:** 1. Enviar por API una reserva a esa franja con Mario Torres. 2. Abrir la franja en la app.

**Datos:** SUV; Básico; Mario Torres

**Resultado esperado:** HTTP 409 SLOT_FULL; no se crea reserva; la app permite elegir otra fecha

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409; 2 captura(s)

## Archivos

![01-p1-sin-cupo.png](01-p1-sin-cupo.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
