# TC-184: Mantener el pago si falla la emisión de la boleta

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 23)
- **Tiempo de ejecución:** 164 ms
- **Trazabilidad:** HU-06 / AC-12
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** AT-707 Sedán Completo "Listo para recoger"; servicio de boleta simulado con error

**Pasos:** 1. Pagar y confirmar. 2. Consultar el pago y la atención. 3. Intentar pagar otra vez.

**Datos:** Recibido 30.00

**Resultado esperado:** El pago queda "Pagado" y la atención "Cerrado"; la boleta queda pendiente de reimpresión; el segundo intento da HTTP 409 ORDER_ALREADY_PAID

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
