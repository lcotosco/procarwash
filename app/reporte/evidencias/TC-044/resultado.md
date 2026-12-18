# TC-044: Rechazar saltos, retrocesos y cierre manual

**Resultado:** Aprobado (429 ms)

**Trazabilidad:** HU-04 / AC-02

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Una atención por cada estado de origen, asignadas al lavador que envía el cambio

**Pasos:** 1. Enviar cada transición por API.

**Datos de Entrada:** En espera a En secado; En lavado a Listo para recoger; En secado a En lavado; Listo para recoger a Cerrado

**Resultado Esperado:** Saltos y retrocesos: HTTP 409; marcar Cerrado: HTTP 403; estado sin cambios. Salir de Cerrado o No asistió lo cubren TC-172 (HTTP 403) y TC-195

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
