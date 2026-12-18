# TC-017: Rechazar tipo de vehículo no permitido

**Resultado:** Aprobado (174 ms)

**Trazabilidad:** HU-02 / AC-01

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Cliente autenticado; franja libre

**Pasos:** 1. Enviar la reserva por API con otro tipo.

**Datos de Entrada:** vehiculo=moto

**Resultado Esperado:** HTTP 422; no se crea reserva ni QR

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
