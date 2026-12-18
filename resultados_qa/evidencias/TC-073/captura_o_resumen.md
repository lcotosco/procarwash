# TC-073: Denegar el reporte a otros roles

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 131)
- **Tiempo de ejecución:** 2808 ms
- **Trazabilidad:** HU-07 / AC-01
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Usuarios cajero, lavador y recepcionista

**Pasos:** 1. Buscar la opción "Reporte". 2. Invocar la API.

**Datos:** Rango 2026-12-09 a 2026-12-09

**Resultado esperado:** Opción oculta; HTTP 403 sin datos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 403; 3 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

![02-p2-final.png](02-p2-final.png)

![03-p3-final.png](03-p3-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
