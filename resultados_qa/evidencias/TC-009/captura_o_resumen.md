# TC-009: Rechazar correo ya registrado en otro documento

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 76)
- **Tiempo de ejecución:** 57 ms
- **Trazabilidad:** HU-01 / AC-05
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Existe cliente con ana.perez@dominio.com

**Pasos:** 1. Registrar otra cuenta con ese correo.

**Datos:** DNI 71234567; ana.perez@dominio.com

**Resultado esperado:** HTTP 409; no se crea cuenta; "Usuario se encuentra registrado"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
