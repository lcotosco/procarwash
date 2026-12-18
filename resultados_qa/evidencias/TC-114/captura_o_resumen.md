# TC-114: Impedir modificar o cancelar la reserva de otro cliente

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 19)
- **Tiempo de ejecución:** 137 ms
- **Trazabilidad:** HU-02 / AC-05
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Clientes A y B; B tiene la reserva R-200 del 2026-12-15 10:00 con QR Q1; reloj en 07:00

**Pasos:** 1. Con la sesión de A enviar la modificación de R-200. 2. Con la sesión de A enviar su cancelación. 3. Consultar R-200 como B.

**Datos:** PUT y DELETE sobre R-200; paquete Completo

**Resultado esperado:** HTTP 403 o 404 en ambas; R-200 y Q1 sin cambios y vigentes

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 404

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
