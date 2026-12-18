# TC-018: Ofrecer solo franjas dentro del horario

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 134)
- **Tiempo de ejecución:** 216 ms
- **Trazabilidad:** HU-02 / AC-02
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Cliente autenticado; hoy 2026-12-14

**Pasos:** 1. Abrir horarios del 2026-12-15. 2. Enviar por API las horas no ofrecidas.

**Datos:** 08:00, 09:00, 10:00, 11:00, 12:00, 13:00, 14:00, 15:00, 16:00, 17:00, 18:00

**Resultado esperado:** Se ofrecen exactamente 09:00, 10:00, 11:00, 12:00, 15:00, 16:00 y 17:00; 08:00, 13:00, 14:00 y 18:00 no se ofrecen y por API dan HTTP 422

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
