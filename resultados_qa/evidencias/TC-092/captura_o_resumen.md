# TC-092: Impedir quedar con menos de 2 administradores

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 88)
- **Tiempo de ejecución:** 46 ms
- **Trazabilidad:** HU-08 / AC-06
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** 2 administradores activos

**Pasos:** 1. Cambiar uno a "Inactivo".

**Datos:** Administrador DNI 40112299

**Resultado esperado:** HTTP 409 "Debe haber al menos 2 administradores activos"; sigue "Activo"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
