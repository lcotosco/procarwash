# TC-188: Deshabilitar "Generar" y mostrar "Reintente" si no hay respuesta en 15 s

**Resultado:** Aprobado (15886 ms)

**Trazabilidad:** HU-07 / AC-09

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Administrador autenticado; servicio de reportes simulado sin respuesta

**Pasos:** 1. Presionar "Generar" y tocarlo de nuevo. 2. Esperar 15 s.

**Datos de Entrada:** Rango 2026-12-01 a 2026-12-09

**Resultado Esperado:** El botón queda disabled durante la consulta y solo se envía 1 petición; a los 15 s se muestra "Reintente" y ningún dato cambia

## Evidencias

![01-p1-reintente.png](01-p1-reintente.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
