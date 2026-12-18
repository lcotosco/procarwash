# TC-025: Exigir la selección de lavador

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 177)
- **Tiempo de ejecución:** 108 ms
- **Trazabilidad:** HU-02 / AC-04
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Franja libre con lavadores activos

**Pasos:** 1. Confirmar sin elegir lavador.

**Datos:** Sedán; Básico; washer vacío

**Resultado esperado:** HTTP 422 WASHER_REQUIRED; sin QR

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
