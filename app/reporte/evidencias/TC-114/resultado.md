# TC-114: Impedir modificar o cancelar la reserva de otro cliente

**Resultado:** Aprobado (137 ms)

**Trazabilidad:** HU-02 / AC-05

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Clientes A y B; B tiene la reserva R-200 del 2026-12-15 10:00 con QR Q1; reloj en 07:00

**Pasos:** 1. Con la sesión de A enviar la modificación de R-200. 2. Con la sesión de A enviar su cancelación. 3. Consultar R-200 como B.

**Datos de Entrada:** PUT y DELETE sobre R-200; paquete Completo

**Resultado Esperado:** HTTP 403 o 404 en ambas; R-200 y Q1 sin cambios y vigentes

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
