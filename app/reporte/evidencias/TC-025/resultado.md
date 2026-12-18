# TC-025: Exigir la selección de lavador

**Resultado:** Aprobado (108 ms)

**Trazabilidad:** HU-02 / AC-04

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Franja libre con lavadores activos

**Pasos:** 1. Confirmar sin elegir lavador.

**Datos de Entrada:** Sedán; Básico; washer vacío

**Resultado Esperado:** HTTP 422 WASHER_REQUIRED; sin QR

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
