# TC-151: Rechazar como cliente el documento de un trabajador activo o inactivo

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 98)
- **Tiempo de ejecución:** 74 ms
- **Trazabilidad:** HU-01 / AC-15
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Trabajadores Juan Quispe (DNI 40112233, "Activo") y Pedro Díaz (DNI 40112244, "Inactivo"); ningún cliente con esos documentos

**Pasos:** 1. Registrar como cliente el DNI 40112233. 2. Registrar como cliente el DNI 40112244.

**Datos:** DNI 40112233 con juan.cliente@dominio.com; DNI 40112244 con pedro.cliente@dominio.com; clave ***

**Resultado esperado:** HTTP 409 en ambos; "Usuario se encuentra registrado"; no se crea ninguna cuenta de cliente

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
