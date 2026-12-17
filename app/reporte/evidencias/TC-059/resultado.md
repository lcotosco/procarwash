# TC-059: Rechazar cantidad o nota excedida

**Resultado:** Aprobado (133 ms)

**Trazabilidad:** HU-05 / AC-05

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** QR escaneado; placa ABC-123

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos de Entrada:** [1] 4 JPEG de 1 MB; [2] nota de 101 caracteres "A"

**Resultado Esperado:** [1] y [2]: HTTP 422

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
