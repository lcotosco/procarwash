# TC-097: Cancelar la reserva sin lavador libre

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 27)
- **Tiempo de ejecución:** 116 ms
- **Trazabilidad:** HU-08 / AC-08
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Juan sin autos pendientes y con 1 reserva futura; nadie libre en la franja

**Pasos:** 1. Dar de baja a Juan.

**Datos:** Reserva 2026-12-15 10:00

**Resultado esperado:** Cancelada; QR inválido; push y SMS "Tu reserva fue cancelada por falta de lavador disponible."

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
