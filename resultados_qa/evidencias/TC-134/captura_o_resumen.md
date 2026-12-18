# TC-134: Rechazar placa con formato inválido y pasar a mayúsculas

- **Estado:** PASSED
- **Prioridad RBT:** P4 (orden 203)
- **Tiempo de ejecución:** 122 ms
- **Trazabilidad:** HU-05 / AC-05
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Dos QR válidos de reservas de las 10:00, sin atención; reloj en 09:55

**Pasos:** 1. Ejecutar una iteración independiente por dato, cada una con su propio QR escaneado. 2. Registrar el veredicto de cada iteración.

**Datos:** [1] abc-123; [2] AB#-123

**Resultado esperado:** [1]: HTTP 201 con placa "ABC-123". [2]: HTTP 422 y "Placa con formato inválido"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
