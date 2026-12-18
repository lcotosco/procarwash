# TC-039: No duplicar el aviso ante reprocesos

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 171)
- **Tiempo de ejecución:** 60 ms
- **Trazabilidad:** HU-03 / AC-03
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Push permitido; atención "En secado"

**Pasos:** 1. Procesar 2 veces el evento de finalización.

**Datos:** Mismo ID de evento

**Resultado esperado:** El cliente recibe exactamente 1 aviso

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
