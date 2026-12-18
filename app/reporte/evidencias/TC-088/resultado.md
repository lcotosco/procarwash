# TC-088: Rechazar clave nueva fuera de la política

**Resultado:** Aprobado (80 ms)

**Trazabilidad:** HU-08 / AC-04

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Cajero con clave temporal

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos de Entrada:** [1] La@26 (5 caracteres); [2] Lava@2026 (9); [3] Lava2026 (sin especial)

**Resultado Esperado:** [1] a [3]: HTTP 422

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
