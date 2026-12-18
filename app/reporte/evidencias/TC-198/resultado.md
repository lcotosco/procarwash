# TC-198: Denegar el registro de tablets a otros roles

**Resultado:** Aprobado (50 ms)

**Trazabilidad:** HU-08 / AC-16

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Usuarios cajero y recepcionista autenticados; tablet TAB-06 no registrada

**Pasos:** 1. Invocar el registro de TAB-06 con cada rol.

**Datos de Entrada:** TAB-06

**Resultado Esperado:** HTTP 403 en ambos; TAB-06 no queda reconocida

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
