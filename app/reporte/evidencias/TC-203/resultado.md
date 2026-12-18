# TC-203: Rechazar fechas futuras en el reporte

**Resultado:** Aprobado (122 ms)

**Trazabilidad:** HU-07 / AC-03

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Hoy 2026-12-10; administrador autenticado

**Pasos:** 1. Consultar 2026-12-10 a 2026-12-10 (hoy). 2. Consultar 2026-12-10 a 2026-12-11 (mañana).

**Datos de Entrada:** [1] fin 2026-12-10; [2] fin 2026-12-11

**Resultado Esperado:** [1] HTTP 200 con los pagos de hoy; [2] HTTP 422 y no se genera reporte

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
