# TC-065: Denegar caja a roles no autorizados

**Resultado:** Aprobado (139 ms)

**Trazabilidad:** HU-06 / AC-02

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Usuarios recepcionista y lavador activos

**Pasos:** 1. Invocar el cobro con cada rol.

**Datos de Entrada:** Atención Sedán Básico

**Resultado Esperado:** HTTP 403; sin pago

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
