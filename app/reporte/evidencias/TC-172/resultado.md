# TC-172: Rechazar el cambio de una atención "Cerrado" o "No asistió"

**Resultado:** Aprobado (135 ms)

**Trazabilidad:** HU-04 / AC-09

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Lavador Juan Quispe con AT-600 "Cerrado" y AT-601 "No asistió" asignadas a él

**Pasos:** 1. Guardar "En lavado" en AT-600. 2. Guardar "En lavado" en AT-601.

**Datos de Entrada:** AT-600; AT-601

**Resultado Esperado:** HTTP 403 en ambos; los estados no cambian

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
