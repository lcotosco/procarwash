# TC-084: Rechazar trabajador duplicado

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 160)
- **Tiempo de ejecución:** 71 ms
- **Trazabilidad:** HU-08 / AC-02
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Existe el DNI 40112233

**Pasos:** 1. Registrarlo otra vez.

**Datos:** DNI 40112233; rol Cajero

**Resultado esperado:** HTTP 409; "Usuario se encuentra registrado"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
