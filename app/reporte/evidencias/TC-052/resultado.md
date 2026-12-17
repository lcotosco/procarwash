# TC-052: Rechazar escaneo fuera de la ventana

**Resultado:** Aprobado (97 ms)

**Trazabilidad:** HU-05 / AC-02

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Reservas de las 10:00 sin escanear

**Pasos:** 1. Escanear a las 09:44. 2. Escanear otra a las 10:11.

**Datos de Entrada:** 09:44; 10:11

**Resultado Esperado:** HTTP 422 y mensaje "QR fuera del horario de atención" en ambos; no se crea atención y el QR no se consume

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
