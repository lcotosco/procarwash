# TC-019: Aceptar la tercera reserva de una franja

**Resultado:** Aprobado (346 ms)

**Trazabilidad:** HU-02 / AC-03

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Franja 2026-12-15 10:00 con 2 reservas; lavador Luis Rojas libre

**Pasos:** 1. Reservar con Luis Rojas. 2. Confirmar.

**Datos de Entrada:** SUV; Básico

**Resultado Esperado:** HTTP 201; la franja queda sin cupos

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
