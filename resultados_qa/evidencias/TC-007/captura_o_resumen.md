# TC-007: Rechazar celular o correo con formato inválido

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 176)
- **Tiempo de ejecución:** 36 ms
- **Trazabilidad:** HU-01 / AC-04
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** DNI 45678912 sin registrar

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos:** [1] celular 887654321; [2] celular 98765432; [3] celular 9876543210; [4] correo ana.perez@

**Resultado esperado:** [1] a [4]: HTTP 422; el campo queda señalado; no se crea cuenta

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
