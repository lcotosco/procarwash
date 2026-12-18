# TC-059: Rechazar cantidad o nota excedida

- **Estado:** PASSED
- **Prioridad RBT:** P4 (orden 199)
- **Tiempo de ejecución:** 208 ms
- **Trazabilidad:** HU-05 / AC-05
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** QR escaneado; placa ABC-123

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos:** [1] 4 JPEG de 1 MB; [2] nota de 101 caracteres "A"

**Resultado esperado:** [1] y [2]: HTTP 422

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
