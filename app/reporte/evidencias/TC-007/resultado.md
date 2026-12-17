# TC-007: Rechazar celular o correo con formato inválido

**Resultado:** Aprobado (37 ms)

**Trazabilidad:** HU-01 / AC-04

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** DNI 45678912 sin registrar

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos de Entrada:** [1] celular 887654321; [2] celular 98765432; [3] celular 9876543210; [4] correo ana.perez@

**Resultado Esperado:** [1] a [4]: HTTP 422; el campo queda señalado; no se crea cuenta

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
