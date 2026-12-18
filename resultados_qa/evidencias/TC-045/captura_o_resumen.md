# TC-045: Impedir modificar atención ajena

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 50)
- **Tiempo de ejecución:** 302 ms
- **Trazabilidad:** HU-04 / AC-02
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Atención AT-200 asignada a Luis Rojas

**Pasos:** 1. Como Juan Quispe cambiar AT-200.

**Datos:** Estado En lavado

**Resultado esperado:** HTTP 403; sin cambios

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 403

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
