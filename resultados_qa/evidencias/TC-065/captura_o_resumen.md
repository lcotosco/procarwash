# TC-065: Denegar caja a roles no autorizados

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 130)
- **Tiempo de ejecución:** 139 ms
- **Trazabilidad:** HU-06 / AC-02
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Usuarios recepcionista y lavador activos

**Pasos:** 1. Invocar el cobro con cada rol.

**Datos:** Atención Sedán Básico

**Resultado esperado:** HTTP 403; sin pago

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 403

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
