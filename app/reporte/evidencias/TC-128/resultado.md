# TC-128: Exigir 3 horas de anticipación para reservar

**Resultado:** Aprobado (179 ms)

**Trazabilidad:** HU-02 / AC-09

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Hoy 2026-12-15; franja 15:00 libre con Juan Quispe y Luis Rojas libres; clientes DNI 45678912 y 71234567 sin reservas

**Pasos:** 1. Con el reloj en 12:00 reservar la franja de las 15:00 con Juan Quispe. 2. Con el reloj en 12:01 reservar la misma franja con Luis Rojas y el otro cliente.

**Datos de Entrada:** [1] reloj 12:00 (3 h 00 min), Juan Quispe; [2] reloj 12:01 (2 h 59 min), Luis Rojas; Sedán; Básico

**Resultado Esperado:** [1] HTTP 201 y 1 QR; [2] HTTP 422 y no se genera QR

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
