# TC-158: Identificar cada QR con su reserva

**Resultado:** Aprobado (73 ms)

**Trazabilidad:** HU-02 / AC-11

**Tipo:** Positivo

**Técnica:** EP

**Precondiciones:** Ana Pérez con 2 reservas a las 11:00 el 2026-12-15: R1 Sedán Básico (QR Q1) y R2 Camioneta Completo (QR Q2); reloj 10:55

**Pasos:** 1. Abrir el detalle de R1 y de R2. 2. Escanear Q2 en recepción.

**Datos de Entrada:** Q1; Q2

**Resultado Esperado:** Cada QR muestra hora 11:00, vehículo y paquete de su reserva; escanear Q2 abre solo R2 con "Camioneta" y "Completo"; Q1 sigue disponible

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
