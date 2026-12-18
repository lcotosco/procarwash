# TC-076: Mostrar un rango sin ventas

- **Estado:** PASSED
- **Prioridad RBT:** P4 (orden 201)
- **Tiempo de ejecución:** 207 ms
- **Trazabilidad:** HU-07 / AC-02
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Sin pagos el 2026-12-01

**Pasos:** 1. Generar.

**Datos:** Inicio y fin 2026-12-01

**Resultado esperado:** HTTP 200; totales en 0.00

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
