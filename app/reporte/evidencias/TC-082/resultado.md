# TC-082: Rechazar alta con cero o dos roles

**Resultado:** Aprobado (50 ms)

**Trazabilidad:** HU-08 / AC-01

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Administrador autenticado; DNI 40112244 sin registrar

**Pasos:** 1. Enviar sin rol. 2. Enviar con dos roles.

**Datos de Entrada:** roles=[] y roles=[Cajero, Lavador]

**Resultado Esperado:** HTTP 422 en ambos

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
