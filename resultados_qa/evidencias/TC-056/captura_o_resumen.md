# TC-056: Validar longitud y formato de la placa

- **Estado:** PASSED
- **Prioridad RBT:** P4 (orden 198)
- **Tiempo de ejecución:** 119 ms
- **Trazabilidad:** HU-05 / AC-04
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** QR escaneado

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos:** [1] ABC-12; [2] ABC-1234; [3] ABC123; [4] AB#-123; [5] ABC-123

**Resultado esperado:** [1] a [4]: HTTP 422; [5]: se acepta

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
