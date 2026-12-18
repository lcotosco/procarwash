# TC-209: Rechazar la reversión de "No asistió" hecha por un rol distinto del administrador

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 155)
- **Tiempo de ejecución:** 81 ms
- **Trazabilidad:** HU-02 / AC-13
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Reserva R-300 de las 2026-12-15 10:00 en "No asistió"; recepcionista y cajero autenticados; reloj 10:12

**Pasos:** 1. La recepcionista intenta revertir R-300. 2. El cajero intenta revertir R-300. 3. Escanear el QR de R-300 a las 10:13.

**Datos:** Reserva R-300; reversión a las 10:12; escaneo a las 10:13

**Resultado esperado:** Pasos 1 y 2: HTTP 403; R-300 sigue en "No asistió"; paso 3: el escaneo es rechazado ("QR no disponible", HTTP 422)

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 403, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
