# TC-163: Denegar la reversión de "No asistió" a otros roles

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 165)
- **Tiempo de ejecución:** 82 ms
- **Trazabilidad:** HU-02 / AC-13
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Reserva R-300 en "No asistió"; usuarios recepcionista, cajero y lavador autenticados

**Pasos:** 1. Invocar la reversión con cada rol.

**Datos:** R-300

**Resultado esperado:** HTTP 403 en los 3; R-300 sigue "No asistió"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 403

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
