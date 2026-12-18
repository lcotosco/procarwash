# TC-017: Rechazar tipo de vehículo no permitido

- **Estado:** PASSED
- **Prioridad RBT:** P4 (orden 196)
- **Tiempo de ejecución:** 174 ms
- **Trazabilidad:** HU-02 / AC-01
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Cliente autenticado; franja libre

**Pasos:** 1. Enviar la reserva por API con otro tipo.

**Datos:** vehiculo=moto

**Resultado esperado:** HTTP 422; no se crea reserva ni QR

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
