# TC-069: Registrar pago, emitir boleta y cerrar

**Resultado:** Aprobado (1087 ms)

**Trazabilidad:** HU-06 / AC-04

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Camioneta Completo "Listo para recoger"; cliente sin push

**Pasos:** 1. Presionar "Pagar". 2. Confirmar el diálogo.

**Datos de Entrada:** Recibido 50.00

**Resultado Esperado:** "Pagado"; 1 boleta; atención "Cerrado"

## Evidencias

![01-p1-pendiente.png](01-p1-pendiente.png)

![02-p1-boleta-b001-00000001.png](02-p1-boleta-b001-00000001.png)

![03-p1-pagado.png](03-p1-pagado.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
