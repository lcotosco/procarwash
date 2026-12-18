# TC-090: Impedir autorrecuperación a trabajadores

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 162)
- **Tiempo de ejecución:** 75 ms
- **Trazabilidad:** HU-08 / AC-05
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Trabajador activo con correo registrado

**Pasos:** 1. Solicitar recuperación con su correo.

**Datos:** recep@dominio.com

**Resultado esperado:** "Si el correo está registrado, recibirás un enlace"; no se envía enlace

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 202

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
