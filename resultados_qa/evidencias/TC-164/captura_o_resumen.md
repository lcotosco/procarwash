# TC-164: Cumplir p95 menor o igual a 3 s al crear y modificar reservas

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 119)
- **Tiempo de ejecución:** 1345 ms
- **Trazabilidad:** HU-02 / AC-14
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Entorno de carga con franjas libres del 2026-12-15 al 2026-12-19

**Pasos:** 1. Ejecutar 100 creaciones. 2. Ejecutar 100 modificaciones. 3. Calcular el p95 de cada operación.

**Datos:** 100 reservas Sedán Básico

**Resultado esperado:** p95 menor o igual a 3 s en ambas operaciones

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
