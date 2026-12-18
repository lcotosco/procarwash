# TC-125: Limitar a 3 solicitudes de recuperación cada 24 horas

**Resultado:** Aprobado (19 ms)

**Trazabilidad:** HU-01 / AC-11

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Cliente con correo registrado; reloj controlado

**Pasos:** 1. Solicitar recuperación 3 veces el 2026-12-15 a las 08:00. 2. Solicitar una 4.ª el 2026-12-16 a las 07:59. 3. Solicitar otra el 2026-12-16 a las 08:01.

**Datos de Entrada:** ana.perez@dominio.com

**Resultado Esperado:** Solicitudes 1 a 3: HTTP 202. La 4.ª: HTTP 429. La de las 08:01: HTTP 202 y el contador vuelve a 1

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
