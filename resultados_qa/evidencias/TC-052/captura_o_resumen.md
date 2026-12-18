# TC-052: Rechazar escaneo fuera de la ventana

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 139)
- **Tiempo de ejecución:** 94 ms
- **Trazabilidad:** HU-05 / AC-02
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Reservas de las 10:00 sin escanear

**Pasos:** 1. Escanear a las 09:44. 2. Escanear otra a las 10:11.

**Datos:** 09:44; 10:11

**Resultado esperado:** HTTP 422 y mensaje "QR fuera del horario de atención" en ambos; no se crea atención y el QR no se consume

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
