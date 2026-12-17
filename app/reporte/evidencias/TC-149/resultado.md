# TC-149: Reintentar el correo de recuperación si el servicio falla

**Resultado:** Aprobado (14 ms)

**Trazabilidad:** HU-01 / AC-13

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Ana Pérez registrada; proveedor de correo simulado que falla el 1.er envío (HTTP 503) y acierta el 2.º

**Pasos:** 1. Solicitar recuperación con el correo. 2. Esperar el reintento.

**Datos de Entrada:** ana.perez@dominio.com

**Resultado Esperado:** Siempre HTTP 202 y "Si el correo está registrado, recibirás un enlace"; el sistema reintenta y llega 1 solo correo con 1 enlace

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
