# TC-027: Modificar justo 2 horas antes

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 137)
- **Tiempo de ejecución:** 92 ms
- **Trazabilidad:** HU-02 / AC-05
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Reserva 2026-12-15 15:00; hora 13:00

**Pasos:** 1. Cambiar paquete. 2. Guardar.

**Datos:** Básico a Completo

**Resultado esperado:** HTTP 200; reserva actualizada

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
