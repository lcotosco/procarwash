# TC-022: Permitir dos reservas en la misma hora

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 136)
- **Tiempo de ejecución:** 85 ms
- **Trazabilidad:** HU-02 / AC-03
- **Tipo / técnica:** Positivo / Tabla de Decisión

**Precondiciones:** Cliente sin reservas; franja 11:00 libre

**Pasos:** 1. Reservar 11:00 con Juan Quispe. 2. Reservar 11:00 con Luis Rojas.

**Datos:** Sedán Básico y Camioneta Completo

**Resultado esperado:** Ambas HTTP 201 con QR distintos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
