# TC-097: Cancelar la reserva sin lavador libre

**Resultado:** Aprobado (116 ms)

**Trazabilidad:** HU-08 / AC-08

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Juan sin autos pendientes y con 1 reserva futura; nadie libre en la franja

**Pasos:** 1. Dar de baja a Juan.

**Datos de Entrada:** Reserva 2026-12-15 10:00

**Resultado Esperado:** Cancelada; QR inválido; push y SMS "Tu reserva fue cancelada por falta de lavador disponible."

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
