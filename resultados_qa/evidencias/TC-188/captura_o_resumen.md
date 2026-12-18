# TC-188: Deshabilitar "Generar" y mostrar "Reintente" si no hay respuesta en 15 s

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 194)
- **Tiempo de ejecución:** 15886 ms
- **Trazabilidad:** HU-07 / AC-09
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Administrador autenticado; servicio de reportes simulado sin respuesta

**Pasos:** 1. Presionar "Generar" y tocarlo de nuevo. 2. Esperar 15 s.

**Datos:** Rango 2026-12-01 a 2026-12-09

**Resultado esperado:** El botón queda disabled durante la consulta y solo se envía 1 petición; a los 15 s se muestra "Reintente" y ningún dato cambia

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); 2 captura(s)

## Archivos

![01-p1-reintente.png](01-p1-reintente.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
