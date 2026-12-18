# TC-074: Consultar un solo día

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 85)
- **Tiempo de ejecución:** 115 ms
- **Trazabilidad:** HU-07 / AC-02
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Administrador autenticado; hay pagos el 2026-12-09

**Pasos:** 1. Elegir fechas. 2. Generar.

**Datos:** Inicio y fin 2026-12-09

**Resultado esperado:** HTTP 200 con los pagos del día en hora Perú

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
