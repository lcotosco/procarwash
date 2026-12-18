# TC-083: Rechazar documento o correo inválidos

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 180)
- **Tiempo de ejecución:** 53 ms
- **Trazabilidad:** HU-08 / AC-01
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Administrador autenticado

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos:** [1] DNI 4011223; [2] CE 00123456; [3] correo juan@

**Resultado esperado:** [1] a [3]: HTTP 422; no se crea usuario

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
