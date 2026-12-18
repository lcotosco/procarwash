# TC-209: Rechazar la reversión de "No asistió" hecha por un rol distinto del administrador

**Resultado:** Aprobado (81 ms)

**Trazabilidad:** HU-02 / AC-13

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Reserva R-300 de las 2026-12-15 10:00 en "No asistió"; recepcionista y cajero autenticados; reloj 10:12

**Pasos:** 1. La recepcionista intenta revertir R-300. 2. El cajero intenta revertir R-300. 3. Escanear el QR de R-300 a las 10:13.

**Datos de Entrada:** Reserva R-300; reversión a las 10:12; escaneo a las 10:13

**Resultado Esperado:** Pasos 1 y 2: HTTP 403; R-300 sigue en "No asistió"; paso 3: el escaneo es rechazado ("QR no disponible", HTTP 422)

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
