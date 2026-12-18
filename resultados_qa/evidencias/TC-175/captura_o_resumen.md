# TC-175: Aplicar la ventana del QR a la búsqueda manual

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 153)
- **Tiempo de ejecución:** 130 ms
- **Trazabilidad:** HU-05 / AC-08
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Cuatro reservas de clientes distintos, una por franja, sin atención: 10:00 (DNI 45678912), 11:00 (71234567), 12:00 (71234568) y 15:00 (71234569)

**Pasos:** 1. Con el reloj en 09:44 buscar y guardar la reserva de las 10:00. 2. Con el reloj en 10:45 hacerlo con la de las 11:00. 3. Con el reloj en 12:10 hacerlo con la de las 12:00. 4. Con el reloj en 15:11 hacerlo con la de las 15:00.

**Datos:** [1] 10:00 a las 09:44; [2] 11:00 a las 10:45; [3] 12:00 a las 12:10; [4] 15:00 a las 15:11; placa ABC-123

**Resultado esperado:** [1] y [4]: HTTP 422 "QR fuera del horario de atención"; [2] y [3]: HTTP 200 y atención "En espera"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
