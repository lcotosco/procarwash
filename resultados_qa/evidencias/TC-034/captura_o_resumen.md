# TC-034: Exigir sesión para reservar

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 129)
- **Tiempo de ejecución:** 67 ms
- **Trazabilidad:** HU-02 / AC-01
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Sin sesión iniciada

**Pasos:** 1. Enviar la petición de reserva sin token.

**Datos:** Sedán; Básico; 2026-12-15 10:00

**Resultado esperado:** HTTP 401; no se crea reserva

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 401

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
