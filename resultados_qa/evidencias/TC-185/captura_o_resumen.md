# TC-185: Agrupar los pagos por día en hora de Perú

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 104)
- **Tiempo de ejecución:** 133 ms
- **Trazabilidad:** HU-07 / AC-06
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Reloj 2026-12-11 08:00; pagos de Juan Quispe: Sedán Básico 15.00 el 2026-12-09 a las 23:59 (hora Perú) y Sedán Básico 15.00 el 2026-12-10 a las 00:00

**Pasos:** 1. Generar del 2026-12-09 al 2026-12-10.

**Datos:** Rango 2026-12-09 a 2026-12-10

**Resultado esperado:** El 2026-12-09 muestra 15.00 con 1 atención; el 2026-12-10 muestra 15.00 con 1 atención; total 30.00

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
