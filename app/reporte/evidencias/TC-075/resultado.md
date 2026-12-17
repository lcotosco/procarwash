# TC-075: Rechazar inicio mayor que fin

**Resultado:** Aprobado (137 ms)

**Trazabilidad:** HU-07 / AC-02

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Administrador autenticado

**Pasos:** 1. Elegir fechas. 2. Generar.

**Datos de Entrada:** Inicio 2026-12-10; fin 2026-12-09

**Resultado Esperado:** HTTP 422; no se genera reporte

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
