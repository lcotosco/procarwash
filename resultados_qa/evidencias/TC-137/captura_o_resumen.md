# TC-137: Reimprimir la boleta sin anular el pago

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 96)
- **Tiempo de ejecución:** 223 ms
- **Trazabilidad:** HU-06 / AC-06
- **Tipo / técnica:** Positivo / EP

**Precondiciones:** Pago registrado y la impresión falló

**Pasos:** 1. Solicitar la reimpresión de la boleta.

**Datos:** Atención pagada S/ 40.00

**Resultado esperado:** La boleta se emite otra vez con el mismo número; el pago sigue "Pagado" y no se duplica

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
