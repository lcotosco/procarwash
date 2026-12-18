# TC-013: Responder igual con correo registrado y no registrado

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 77)
- **Tiempo de ejecución:** 22 ms
- **Trazabilidad:** HU-01 / AC-08
- **Tipo / técnica:** Positivo / Tabla de Decisión

**Precondiciones:** Solo ana.perez@dominio.com está registrado

**Pasos:** 1. Solicitar recuperación con cada correo.

**Datos:** ana.perez@dominio.com; nadie@dominio.com

**Resultado esperado:** Mismo HTTP 202 y "Si el correo está registrado, recibirás un enlace"; solo se envía al registrado

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 202

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
