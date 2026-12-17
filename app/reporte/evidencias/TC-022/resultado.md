# TC-022: Permitir dos reservas en la misma hora

**Resultado:** Aprobado (101 ms)

**Trazabilidad:** HU-02 / AC-03

**Tipo:** Positivo

**Técnica:** Tabla de Decisión

**Precondiciones:** Cliente sin reservas; franja 11:00 libre

**Pasos:** 1. Reservar 11:00 con Juan Quispe. 2. Reservar 11:00 con Luis Rojas.

**Datos de Entrada:** Sedán Básico y Camioneta Completo

**Resultado Esperado:** Ambas HTTP 201 con QR distintos

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
