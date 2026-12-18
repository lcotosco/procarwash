# TC-044: Rechazar saltos, retrocesos y cierre manual

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 82)
- **Tiempo de ejecución:** 429 ms
- **Trazabilidad:** HU-04 / AC-02
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Una atención por cada estado de origen, asignadas al lavador que envía el cambio

**Pasos:** 1. Enviar cada transición por API.

**Datos:** En espera a En secado; En lavado a Listo para recoger; En secado a En lavado; Listo para recoger a Cerrado

**Resultado esperado:** Saltos y retrocesos: HTTP 409; marcar Cerrado: HTTP 403; estado sin cambios. Salir de Cerrado o No asistió lo cubren TC-172 (HTTP 403) y TC-195

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 403, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
