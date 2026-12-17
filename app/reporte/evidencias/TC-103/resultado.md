# TC-103: Cancelar justo 2 horas antes

**Resultado:** Aprobado (144 ms)

**Trazabilidad:** HU-02 / AC-05

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Reserva 2026-12-15 15:00 con QR Q1; hora 13:00

**Pasos:** 1. Cancelar la reserva. 2. Adelantar el reloj a las 15:00 y escanear Q1.

**Datos de Entrada:** Hora 13:00

**Resultado Esperado:** HTTP 200; reserva cancelada; al escanear Q1 se muestra "QR no disponible" y no se crea atención

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
