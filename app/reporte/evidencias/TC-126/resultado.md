# TC-126: Anular los enlaces anteriores al pedir uno nuevo

**Resultado:** Aprobado (42 ms)

**Trazabilidad:** HU-01 / AC-11

**Tipo:** Negativo

**Técnica:** Transición de estados

**Precondiciones:** Cliente con correo registrado

**Pasos:** 1. Solicitar recuperación (enlace E1). 2. Solicitar otra (enlace E2). 3. Usar E1. 4. Usar E2.

**Datos de Entrada:** ana.perez@dominio.com

**Resultado Esperado:** E1: HTTP 410 y "Enlace caducado y/o utilizado". E2: HTTP 200

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
