# TC-181: Cancelar el diálogo de pago sin registrar el cobro

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 187)
- **Tiempo de ejecución:** 701 ms
- **Trazabilidad:** HU-06 / AC-10
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** AT-705 Sedán Básico "Listo para recoger"; cajero autenticado

**Pasos:** 1. Presionar "Pagar". 2. Cancelar el diálogo de confirmación.

**Datos:** Recibido 20.00

**Resultado esperado:** No se registra ningún pago; el cobro sigue "Pendiente" y la atención "Listo para recoger"; no hay boleta

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 1 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
