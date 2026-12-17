# TC-163: Denegar la reversión de "No asistió" a otros roles

**Resultado:** Aprobado (89 ms)

**Trazabilidad:** HU-02 / AC-13

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Reserva R-300 en "No asistió"; usuarios recepcionista, cajero y lavador autenticados

**Pasos:** 1. Invocar la reversión con cada rol.

**Datos de Entrada:** R-300

**Resultado Esperado:** HTTP 403 en los 3; R-300 sigue "No asistió"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
