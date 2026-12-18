# TC-013: Responder igual con correo registrado y no registrado

**Resultado:** Aprobado (22 ms)

**Trazabilidad:** HU-01 / AC-08

**Tipo:** Positivo

**Técnica:** Tabla de Decisión

**Precondiciones:** Solo ana.perez@dominio.com está registrado

**Pasos:** 1. Solicitar recuperación con cada correo.

**Datos de Entrada:** ana.perez@dominio.com; nadie@dominio.com

**Resultado Esperado:** Mismo HTTP 202 y "Si el correo está registrado, recibirás un enlace"; solo se envía al registrado

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
