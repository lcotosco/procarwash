# TC-133: Descartar un cambio offline que genera conflicto

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 29)
- **Tiempo de ejecución:** 98 ms
- **Trazabilidad:** HU-04 / AC-08
- **Tipo / técnica:** Negativo / Transición de estados

**Precondiciones:** Tablet sin red con "En lavado" guardado; el administrador ya corrigió la atención en el servidor

**Pasos:** 1. Restablecer la conexión.

**Datos:** Cambio local "En lavado" con version 1; servidor en version 2

**Resultado esperado:** El servidor responde HTTP 409; se descarta el cambio local y la tablet muestra el estado vigente

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
