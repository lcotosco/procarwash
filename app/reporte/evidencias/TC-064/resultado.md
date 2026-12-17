# TC-064: Ignorar un monto alterado por el cliente

**Resultado:** Aprobado (204 ms)

**Trazabilidad:** HU-06 / AC-01

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** SUV Completo "Listo para recoger"

**Pasos:** 1. Enviar el pago por API con total modificado.

**Datos de Entrada:** total=1.00; recibido=40.00

**Resultado Esperado:** HTTP 422 y sigue "Pendiente", o HTTP 201 con total 40.00 y vuelto 0.00; nunca se registra un pago de 1.00

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
