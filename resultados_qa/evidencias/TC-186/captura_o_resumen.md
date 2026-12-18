# TC-186: Mostrar la cantidad de atenciones pagadas por lavador

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 67)
- **Tiempo de ejecución:** 149 ms
- **Trazabilidad:** HU-07 / AC-07
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** El 2026-12-09 Juan Quispe cobró Sedán Básico 15.00, Sedán Completo 30.00 y Camioneta Completo 50.00; Luis Rojas (inactivo) cobró SUV Básico 20.00

**Pasos:** 1. Generar del 2026-12-09 al 2026-12-09.

**Datos:** Rango 2026-12-09

**Resultado esperado:** Juan Quispe: 3 atenciones, ventas 95.00 y comisión 12.00; Luis Rojas: 1 atención, ventas 20.00 y comisión 2.40

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
