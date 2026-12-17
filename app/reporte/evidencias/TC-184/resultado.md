# TC-184: Mantener el pago si falla la emisión de la boleta

**Resultado:** Aprobado (222 ms)

**Trazabilidad:** HU-06 / AC-12

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** AT-707 Sedán Completo "Listo para recoger"; servicio de boleta simulado con error

**Pasos:** 1. Pagar y confirmar. 2. Consultar el pago y la atención. 3. Intentar pagar otra vez.

**Datos de Entrada:** Recibido 30.00

**Resultado Esperado:** El pago queda "Pagado" y la atención "Cerrado"; la boleta queda pendiente de reimpresión; el segundo intento da HTTP 409 ORDER_ALREADY_PAID

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
