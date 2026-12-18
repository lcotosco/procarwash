# TC-118: No ofrecer un lavador inactivo

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 91)
- **Tiempo de ejecución:** 691 ms
- **Trazabilidad:** HU-02 / AC-04
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Juan Quispe en estado "Inactivo"; franja 2026-12-15 10:00 libre

**Pasos:** 1. Abrir la lista de lavadores de la franja. 2. Forzar su ID por API.

**Datos:** washer=Juan Quispe

**Resultado esperado:** No aparece en la app; por API HTTP 409 WASHER_NOT_AVAILABLE; no se crea reserva

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 409; 2 captura(s)

## Archivos

![01-p1-luis-rojas.png](01-p1-luis-rojas.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
