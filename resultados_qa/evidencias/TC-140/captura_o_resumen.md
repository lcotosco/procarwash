# TC-140: Redondear la comisión a 2 decimales (mitad hacia arriba)

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 147)
- **Tiempo de ejecución:** 0 ms
- **Trazabilidad:** HU-07 / AC-05
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Acceso a la función de cálculo de comisión (prueba de unidad o endpoint interno); con las 6 tarifas vigentes el resultado siempre tiene 2 decimales, por lo que se usan precios sintéticos

**Pasos:** 1. Calcular la comisión de cada precio sintético. 2. Registrar el veredicto de cada iteración.

**Datos:** [1] Sedán 10.05 (1.005); [2] SUV 33.33 (3.9996); [3] Camioneta 10.10 (1.515); [4] SUV 20.00 (2.40)

**Resultado esperado:** [1] 1.01; [2] 4.00; [3] 1.52; [4] 2.40; todas con 2 decimales

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [consola_logs.txt](consola_logs.txt)
