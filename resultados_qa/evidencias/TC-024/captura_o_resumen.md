# TC-024: Impedir elegir un lavador ocupado

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 34)
- **Tiempo de ejecución:** 699 ms
- **Trazabilidad:** HU-02 / AC-04
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Juan Quispe con reserva 2026-12-15 10:00

**Pasos:** 1. Abrir la lista de lavadores de esa franja. 2. Forzar su ID por API.

**Datos:** washer=Juan Quispe

**Resultado esperado:** No seleccionable en la app; por API HTTP 409 WASHER_NOT_AVAILABLE

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409; 1 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
