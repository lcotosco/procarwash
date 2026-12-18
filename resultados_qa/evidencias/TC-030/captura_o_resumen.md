# TC-030: Invalidar el QR al cancelar

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 35)
- **Tiempo de ejecución:** 137 ms
- **Trazabilidad:** HU-02 / AC-06
- **Tipo / técnica:** Positivo / Tabla de Decisión

**Precondiciones:** Franja 2026-12-15 10:00 llena (3 reservas); una es del cliente A con Juan Quispe y QR Q1; cliente B autenticado; reloj en 07:00

**Pasos:** 1. A cancela. 2. B reserva esa franja con Juan Quispe. 3. Adelantar el reloj a las 10:00, dentro de la ventana original. 4. Escanear Q1.

**Datos:** Reserva del 2026-12-15 10:00

**Resultado esperado:** Cancelación HTTP 200 sin QR nuevo; la reserva de B da HTTP 201; Q1 da HTTP 422 QR_REVOKED, no un error de ventana; mensaje "QR no disponible"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
