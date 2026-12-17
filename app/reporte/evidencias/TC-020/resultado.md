# TC-020: Rechazar la cuarta reserva de una franja

**Resultado:** Aprobado (1863 ms)

**Trazabilidad:** HU-02 / AC-03

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Franja 2026-12-15 10:00 con 3 reservas (Juan Quispe, Luis Rojas y Pedro Díaz); cuarto lavador activo y libre, Mario Torres

**Pasos:** 1. Enviar por API una reserva a esa franja con Mario Torres. 2. Abrir la franja en la app.

**Datos de Entrada:** SUV; Básico; Mario Torres

**Resultado Esperado:** HTTP 409 SLOT_FULL; no se crea reserva; la app permite elegir otra fecha

## Evidencias

![01-p1-sin-cupo.png](01-p1-sin-cupo.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
