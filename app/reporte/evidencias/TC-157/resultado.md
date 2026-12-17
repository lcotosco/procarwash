# TC-157: Rechazar un QR alterado

**Resultado:** Aprobado (80 ms)

**Trazabilidad:** HU-02 / AC-11

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Reserva 2026-12-15 10:00 con QR Q1 válido; tablet con conexión; reloj 09:55

**Pasos:** 1. Cambiar el último carácter del token de Q1. 2. Escanear el QR alterado. 3. Escanear el Q1 original.

**Datos de Entrada:** Q1 alterado y Q1 original

**Resultado Esperado:** El alterado: HTTP 422 "QR no disponible" y no se crea atención; el original sigue siendo válido

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
