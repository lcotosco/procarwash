# TC-034: Exigir sesión para reservar

**Resultado:** Aprobado (67 ms)

**Trazabilidad:** HU-02 / AC-01

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Sin sesión iniciada

**Pasos:** 1. Enviar la petición de reserva sin token.

**Datos de Entrada:** Sedán; Básico; 2026-12-15 10:00

**Resultado Esperado:** HTTP 401; no se crea reserva

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
