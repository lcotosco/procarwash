# TC-118: No ofrecer un lavador inactivo

**Resultado:** Aprobado (693 ms)

**Trazabilidad:** HU-02 / AC-04

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Juan Quispe en estado "Inactivo"; franja 2026-12-15 10:00 libre

**Pasos:** 1. Abrir la lista de lavadores de la franja. 2. Forzar su ID por API.

**Datos de Entrada:** washer=Juan Quispe

**Resultado Esperado:** No aparece en la app; por API HTTP 409 WASHER_NOT_AVAILABLE; no se crea reserva

## Evidencias

![01-p1-luis-rojas.png](01-p1-luis-rojas.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
