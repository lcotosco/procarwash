# TC-056: Validar longitud y formato de la placa

**Resultado:** Aprobado (109 ms)

**Trazabilidad:** HU-05 / AC-04

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** QR escaneado

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos de Entrada:** [1] ABC-12; [2] ABC-1234; [3] ABC123; [4] AB#-123; [5] ABC-123

**Resultado Esperado:** [1] a [4]: HTTP 422; [5]: se acepta

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
