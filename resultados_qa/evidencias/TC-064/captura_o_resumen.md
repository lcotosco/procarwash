# TC-064: Ignorar un monto alterado por el cliente

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 54)
- **Tiempo de ejecución:** 231 ms
- **Trazabilidad:** HU-06 / AC-01
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** SUV Completo "Listo para recoger"

**Pasos:** 1. Enviar el pago por API con total modificado.

**Datos:** total=1.00; recibido=40.00

**Resultado esperado:** HTTP 422 y sigue "Pendiente", o HTTP 201 con total 40.00 y vuelto 0.00; nunca se registra un pago de 1.00

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
