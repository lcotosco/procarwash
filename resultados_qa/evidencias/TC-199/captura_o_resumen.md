# TC-199: Crear los 2 primeros administradores y la primera tablet en la carga inicial

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 70)
- **Tiempo de ejecución:** 36 ms
- **Trazabilidad:** HU-08 / AC-16
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Base de datos vacía

**Pasos:** 1. Ejecutar la carga inicial. 2. Consultar los administradores y las tablets. 3. Ejecutar la carga inicial otra vez.

**Datos:** Carga inicial

**Resultado esperado:** Existen 2 administradores "Activo" con clave temporal de cambio obligatorio y 1 tablet reconocida; la 2.ª ejecución no duplica nada

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [consola_logs.txt](consola_logs.txt)
