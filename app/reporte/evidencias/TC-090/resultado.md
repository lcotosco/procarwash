# TC-090: Impedir autorrecuperación a trabajadores

**Resultado:** Aprobado (66 ms)

**Trazabilidad:** HU-08 / AC-05

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Trabajador activo con correo registrado

**Pasos:** 1. Solicitar recuperación con su correo.

**Datos de Entrada:** recep@dominio.com

**Resultado Esperado:** "Si el correo está registrado, recibirás un enlace"; no se envía enlace

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
