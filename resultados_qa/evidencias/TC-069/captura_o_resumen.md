# TC-069: Registrar pago, emitir boleta y cerrar

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 11)
- **Tiempo de ejecución:** 1087 ms
- **Trazabilidad:** HU-06 / AC-04
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Camioneta Completo "Listo para recoger"; cliente sin push

**Pasos:** 1. Presionar "Pagar". 2. Confirmar el diálogo.

**Datos:** Recibido 50.00

**Resultado esperado:** "Pagado"; 1 boleta; atención "Cerrado"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 3 captura(s)

## Archivos

![01-p1-pendiente.png](01-p1-pendiente.png)

![02-p1-boleta-b001-00000001.png](02-p1-boleta-b001-00000001.png)

![03-p1-pagado.png](03-p1-pagado.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
