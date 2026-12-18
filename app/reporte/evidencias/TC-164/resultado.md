# TC-164: Cumplir p95 menor o igual a 3 s al crear y modificar reservas

**Resultado:** Aprobado (1345 ms)

**Trazabilidad:** HU-02 / AC-14

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Entorno de carga con franjas libres del 2026-12-15 al 2026-12-19

**Pasos:** 1. Ejecutar 100 creaciones. 2. Ejecutar 100 modificaciones. 3. Calcular el p95 de cada operación.

**Datos de Entrada:** 100 reservas Sedán Básico

**Resultado Esperado:** p95 menor o igual a 3 s en ambas operaciones

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
