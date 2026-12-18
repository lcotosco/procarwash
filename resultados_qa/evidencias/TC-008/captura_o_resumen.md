# TC-008: Rechazar documento ya registrado

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 45)
- **Tiempo de ejecución:** 67 ms
- **Trazabilidad:** HU-01 / AC-05
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Existe cliente con DNI 45678912

**Pasos:** 1. Registrar otra cuenta con ese DNI.

**Datos:** DNI 45678912; correo otro@dominio.com

**Resultado esperado:** HTTP 409; "Usuario se encuentra registrado"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
