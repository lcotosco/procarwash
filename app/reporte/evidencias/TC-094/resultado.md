# TC-094: Revocar la sesión al dar de baja

**Resultado:** Aprobado (66 ms)

**Trazabilidad:** HU-08 / AC-07

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Cajero con sesión abierta

**Pasos:** 1. Cambiarlo a "Inactivo". 2. El cajero hace otra petición.

**Datos de Entrada:** Usuario 40112266

**Resultado Esperado:** HTTP 401; tampoco puede iniciar sesión

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
