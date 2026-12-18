# TC-091: Permitir baja con 3 administradores

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 182)
- **Tiempo de ejecución:** 77 ms
- **Trazabilidad:** HU-08 / AC-06
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** 3 administradores activos

**Pasos:** 1. Cambiar uno a "Inactivo".

**Datos:** Administrador DNI 40112288

**Resultado esperado:** HTTP 200; quedan 2

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
