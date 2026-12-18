# TC-088: Rechazar clave nueva fuera de la política

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 181)
- **Tiempo de ejecución:** 80 ms
- **Trazabilidad:** HU-08 / AC-04
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Cajero con clave temporal

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos:** [1] La@26 (5 caracteres); [2] ***6 (9); [3] Lava2026 (sin especial)

**Resultado esperado:** [1] a [3]: HTTP 422

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 403, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
