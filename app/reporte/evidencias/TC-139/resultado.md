# TC-139: Validar el rango máximo de 31 días

**Resultado:** Aprobado (142 ms)

**Trazabilidad:** HU-07 / AC-03

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Hoy 2026-12-10; administrador autenticado

**Pasos:** 1. Consultar 2026-11-09 a 2026-12-09 (31 días). 2. Consultar 2026-11-08 a 2026-12-09 (32 días).

**Datos de Entrada:** [1] 2026-11-09 a 2026-12-09; [2] 2026-11-08 a 2026-12-09

**Resultado Esperado:** [1] HTTP 200; [2] HTTP 422 y no se genera reporte

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
