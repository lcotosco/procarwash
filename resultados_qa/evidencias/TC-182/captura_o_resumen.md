# TC-182: Registrar la incidencia por caída superior a 5 minutos sin autorizar la entrega

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 103)
- **Tiempo de ejecución:** 144 ms
- **Trazabilidad:** HU-06 / AC-11
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** AT-706 Sedán Básico "Listo para recoger"; caja sin red durante 6 minutos; administrador autenticado

**Pasos:** 1. El cajero avisa al administrador. 2. El administrador registra la incidencia. 3. El administrador intenta cerrar AT-706 sin pago.

**Datos:** Motivo "Caída de internet 6 min"

**Resultado esperado:** La incidencia queda registrada con usuario y hora; el cierre sin pago se rechaza con HTTP 409; AT-706 sigue "Listo para recoger" y el cobro "Pendiente"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
