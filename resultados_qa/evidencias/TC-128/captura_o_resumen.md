# TC-128: Exigir 3 horas de anticipación para reservar

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 145)
- **Tiempo de ejecución:** 179 ms
- **Trazabilidad:** HU-02 / AC-09
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Hoy 2026-12-15; franja 15:00 libre con Juan Quispe y Luis Rojas libres; clientes DNI 45678912 y 71234567 sin reservas

**Pasos:** 1. Con el reloj en 12:00 reservar la franja de las 15:00 con Juan Quispe. 2. Con el reloj en 12:01 reservar la misma franja con Luis Rojas y el otro cliente.

**Datos:** [1] reloj 12:00 (3 h 00 min), Juan Quispe; [2] reloj 12:01 (2 h 59 min), Luis Rojas; Sedán; Básico

**Resultado esperado:** [1] HTTP 201 y 1 QR; [2] HTTP 422 y no se genera QR

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
