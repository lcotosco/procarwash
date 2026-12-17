# TC-073: Denegar el reporte a otros roles

**Resultado:** Aprobado (2795 ms)

**Trazabilidad:** HU-07 / AC-01

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Usuarios cajero, lavador y recepcionista

**Pasos:** 1. Buscar la opción "Reporte". 2. Invocar la API.

**Datos de Entrada:** Rango 2026-12-09 a 2026-12-09

**Resultado Esperado:** Opción oculta; HTTP 403 sin datos

## Evidencias

![01-p1-final.png](01-p1-final.png)

![02-p2-final.png](02-p2-final.png)

![03-p3-final.png](03-p3-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
