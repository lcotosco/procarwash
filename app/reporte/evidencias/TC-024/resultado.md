# TC-024: Impedir elegir un lavador ocupado

**Resultado:** Aprobado (699 ms)

**Trazabilidad:** HU-02 / AC-04

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Juan Quispe con reserva 2026-12-15 10:00

**Pasos:** 1. Abrir la lista de lavadores de esa franja. 2. Forzar su ID por API.

**Datos de Entrada:** washer=Juan Quispe

**Resultado Esperado:** No seleccionable en la app; por API HTTP 409 WASHER_NOT_AVAILABLE

## Evidencias

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
