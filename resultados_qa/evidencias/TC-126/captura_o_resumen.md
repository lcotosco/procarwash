# TC-126: Anular los enlaces anteriores al pedir uno nuevo

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 62)
- **Tiempo de ejecución:** 27 ms
- **Trazabilidad:** HU-01 / AC-11
- **Tipo / técnica:** Negativo / Transición de estados

**Precondiciones:** Cliente con correo registrado

**Pasos:** 1. Solicitar recuperación (enlace E1). 2. Solicitar otra (enlace E2). 3. Usar E1. 4. Usar E2.

**Datos:** ana.perez@dominio.com

**Resultado esperado:** E1: HTTP 410 y "Enlace caducado y/o utilizado". E2: HTTP 200

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 202, 410

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
