# TC-175: Aplicar la ventana del QR a la búsqueda manual

**Resultado:** Aprobado (130 ms)

**Trazabilidad:** HU-05 / AC-08

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Cuatro reservas de clientes distintos, una por franja, sin atención: 10:00 (DNI 45678912), 11:00 (71234567), 12:00 (71234568) y 15:00 (71234569)

**Pasos:** 1. Con el reloj en 09:44 buscar y guardar la reserva de las 10:00. 2. Con el reloj en 10:45 hacerlo con la de las 11:00. 3. Con el reloj en 12:10 hacerlo con la de las 12:00. 4. Con el reloj en 15:11 hacerlo con la de las 15:00.

**Datos de Entrada:** [1] 10:00 a las 09:44; [2] 11:00 a las 10:45; [3] 12:00 a las 12:10; [4] 15:00 a las 15:11; placa ABC-123

**Resultado Esperado:** [1] y [4]: HTTP 422 "QR fuera del horario de atención"; [2] y [3]: HTTP 200 y atención "En espera"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
