# TC-074: Consultar un solo día

**Resultado:** Aprobado (115 ms)

**Trazabilidad:** HU-07 / AC-02

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Administrador autenticado; hay pagos el 2026-12-09

**Pasos:** 1. Elegir fechas. 2. Generar.

**Datos de Entrada:** Inicio y fin 2026-12-09

**Resultado Esperado:** HTTP 200 con los pagos del día en hora Perú

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
