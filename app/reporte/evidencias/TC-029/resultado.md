# TC-029: Invalidar el QR anterior al modificar

**Resultado:** Aprobado (100 ms)

**Trazabilidad:** HU-02 / AC-06

**Tipo:** Positivo

**Técnica:** Tabla de Decisión

**Precondiciones:** Reserva 2026-12-15 10:00 con QR Q1; reloj en 07:00

**Pasos:** 1. Modificar la franja. 2. Adelantar el reloj a las 10:00, dentro de la ventana original. 3. Escanear Q1 en recepción. 4. Adelantar el reloj a las 16:00 y escanear Q2.

**Datos de Entrada:** Nueva franja 16:00

**Resultado Esperado:** Se genera QR Q2; Q1 da HTTP 422 QR_REVOKED, no un error de ventana, con "QR no disponible" y sin crear atención; Q2 da HTTP 200 y se acepta el ingreso

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
