# TC-191: Rechazar como trabajador el documento de un cliente

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 106)
- **Tiempo de ejecución:** 60 ms
- **Trazabilidad:** HU-08 / AC-13
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Cliente Ana Pérez (DNI 45678912) registrado; administrador autenticado

**Pasos:** 1. Registrar un trabajador con ese DNI y rol Cajero.

**Datos:** DNI 45678912; Rosa; Díaz Vega; rosa.diaz@dominio.com; rol Cajero

**Resultado esperado:** HTTP 409; "Usuario se encuentra registrado"; no se crea el usuario ni se envía correo; la cuenta del cliente no cambia

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
