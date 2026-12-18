# TC-172: Rechazar el cambio de una atención "Cerrado" o "No asistió"

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 166)
- **Tiempo de ejecución:** 103 ms
- **Trazabilidad:** HU-04 / AC-09
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Lavador Juan Quispe con AT-600 "Cerrado" y AT-601 "No asistió" asignadas a él

**Pasos:** 1. Guardar "En lavado" en AT-600. 2. Guardar "En lavado" en AT-601.

**Datos:** AT-600; AT-601

**Resultado esperado:** HTTP 403 en ambos; los estados no cambian

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 403

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
