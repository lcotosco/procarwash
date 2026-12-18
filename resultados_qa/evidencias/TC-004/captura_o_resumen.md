# TC-004: Aceptar contraseña de 6 y de 8 caracteres

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 174)
- **Tiempo de ejecución:** 150 ms
- **Trazabilidad:** HU-01 / AC-03
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Documentos y correos sin registrar

**Pasos:** 1. Registrar con la primera clave. 2. Registrar otra cuenta con la segunda.

**Datos:** [1] DNI 45678001; clave6@dominio.com; clave ***. [2] DNI 45678002; clave8@dominio.com; clave ***

**Resultado esperado:** HTTP 201 y "Registro exitoso" en ambos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
