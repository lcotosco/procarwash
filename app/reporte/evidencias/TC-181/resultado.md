# TC-181: Cancelar el diálogo de pago sin registrar el cobro

**Resultado:** Aprobado (736 ms)

**Trazabilidad:** HU-06 / AC-10

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** AT-705 Sedán Básico "Listo para recoger"; cajero autenticado

**Pasos:** 1. Presionar "Pagar". 2. Cancelar el diálogo de confirmación.

**Datos de Entrada:** Recibido 20.00

**Resultado Esperado:** No se registra ningún pago; el cobro sigue "Pendiente" y la atención "Listo para recoger"; no hay boleta

## Evidencias

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
