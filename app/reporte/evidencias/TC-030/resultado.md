# TC-030: Invalidar el QR al cancelar

**Resultado:** Aprobado (120 ms)

**Trazabilidad:** HU-02 / AC-06

**Tipo:** Positivo

**Técnica:** Tabla de Decisión

**Precondiciones:** Franja 2026-12-15 10:00 llena (3 reservas); una es del cliente A con Juan Quispe y QR Q1; cliente B autenticado; reloj en 07:00

**Pasos:** 1. A cancela. 2. B reserva esa franja con Juan Quispe. 3. Adelantar el reloj a las 10:00, dentro de la ventana original. 4. Escanear Q1.

**Datos de Entrada:** Reserva del 2026-12-15 10:00

**Resultado Esperado:** Cancelación HTTP 200 sin QR nuevo; la reserva de B da HTTP 201; Q1 da HTTP 422 QR_REVOKED, no un error de ventana; mensaje "QR no disponible"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
