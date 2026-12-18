# TC-138: Rechazar el cobro sin conexión y cobrar al volver la red

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 63)
- **Tiempo de ejecución:** 1704 ms
- **Trazabilidad:** HU-06 / AC-07, AC-11
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Atención "Listo para recoger"; caja sin conexión

**Pasos:** 1. Presionar "Pagar" sin conexión. 2. Restablecer la red. 3. Presionar "Pagar" y confirmar.

**Datos:** Total 40.00; recibido 50.00

**Resultado esperado:** Sin red: no se registra el pago, se muestra "No se encuentra conectado a una red" y sigue "Pendiente"; con red: el pago queda "Pagado", se emite 1 boleta y la atención pasa a "Cerrado"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 3 captura(s)

## Archivos

![01-p1-no-se-encuentra-conectado-a-una-red.png](01-p1-no-se-encuentra-conectado-a-una-red.png)

![02-p1-pago-registrado.png](02-p1-pago-registrado.png)

![03-p1-final.png](03-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
