# TC-125: Limitar a 3 solicitudes de recuperación cada 24 horas

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 144)
- **Tiempo de ejecución:** 19 ms
- **Trazabilidad:** HU-01 / AC-11
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Cliente con correo registrado; reloj controlado

**Pasos:** 1. Solicitar recuperación 3 veces el 2026-12-15 a las 08:00. 2. Solicitar una 4.ª el 2026-12-16 a las 07:59. 3. Solicitar otra el 2026-12-16 a las 08:01.

**Datos:** ana.perez@dominio.com

**Resultado esperado:** Solicitudes 1 a 3: HTTP 202. La 4.ª: HTTP 429. La de las 08:01: HTTP 202 y el contador vuelve a 1

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 202, 429

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
