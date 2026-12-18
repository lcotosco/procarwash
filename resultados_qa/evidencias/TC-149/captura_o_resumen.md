# TC-149: Reintentar el correo de recuperación si el servicio falla

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 115)
- **Tiempo de ejecución:** 13 ms
- **Trazabilidad:** HU-01 / AC-13
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Ana Pérez registrada; proveedor de correo simulado que falla el 1.er envío (HTTP 503) y acierta el 2.º

**Pasos:** 1. Solicitar recuperación con el correo. 2. Esperar el reintento.

**Datos:** ana.perez@dominio.com

**Resultado esperado:** Siempre HTTP 202 y "Si el correo está registrado, recibirás un enlace"; el sistema reintenta y llega 1 solo correo con 1 enlace

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 202

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
