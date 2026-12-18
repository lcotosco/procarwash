# TC-198: Denegar el registro de tablets a otros roles

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 133)
- **Tiempo de ejecución:** 50 ms
- **Trazabilidad:** HU-08 / AC-16
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Usuarios cajero y recepcionista autenticados; tablet TAB-06 no registrada

**Pasos:** 1. Invocar el registro de TAB-06 con cada rol.

**Datos:** TAB-06

**Resultado esperado:** HTTP 403 en ambos; TAB-06 no queda reconocida

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 403

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
