# TC-133: Descartar un cambio offline que genera conflicto

**Resultado:** Aprobado (89 ms)

**Trazabilidad:** HU-04 / AC-08

**Tipo:** Negativo

**Técnica:** Transición de estados

**Precondiciones:** Tablet sin red con "En lavado" guardado; el administrador ya corrigió la atención en el servidor

**Pasos:** 1. Restablecer la conexión.

**Datos de Entrada:** Cambio local "En lavado" con version 1; servidor en version 2

**Resultado Esperado:** El servidor responde HTTP 409; se descarta el cambio local y la tablet muestra el estado vigente

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
