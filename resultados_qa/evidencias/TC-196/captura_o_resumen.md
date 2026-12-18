# TC-196: Denegar la corrección a otros roles y exigir motivo

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 168)
- **Tiempo de ejecución:** 135 ms
- **Trazabilidad:** HU-08 / AC-15
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** AT-804 en "En secado"; usuarios cajero, lavador asignado y administrador autenticados

**Pasos:** 1. El cajero y el lavador intentan corregir AT-804. 2. El administrador corrige AT-804 sin motivo.

**Datos:** AT-804 a "En lavado"; motivo vacío

**Resultado esperado:** HTTP 403 para el cajero y el lavador; HTTP 422 sin motivo; AT-804 sigue "En secado"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 403, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
