# TC-157: Rechazar un QR alterado

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 66)
- **Tiempo de ejecución:** 76 ms
- **Trazabilidad:** HU-02 / AC-11
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Reserva 2026-12-15 10:00 con QR Q1 válido; tablet con conexión; reloj 09:55

**Pasos:** 1. Cambiar el último carácter del token de Q1. 2. Escanear el QR alterado. 3. Escanear el Q1 original.

**Datos:** Q1 alterado y Q1 original

**Resultado esperado:** El alterado: HTTP 422 "QR no disponible" y no se crea atención; el original sigue siendo válido

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
