# TC-117: Crear una sola cuenta ante registros simultáneos

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 28)
- **Tiempo de ejecución:** 47 ms
- **Trazabilidad:** HU-01 / AC-05
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** DNI 45678099 sin registrar; 2 dispositivos con el formulario completo

**Pasos:** 1. Presionar "Registrar" en ambos a la vez. 2. Contar las cuentas.

**Datos:** DNI 45678099 en ambos; correos uno@dominio.com y dos@dominio.com; idempotency_key distintas

**Resultado esperado:** Una HTTP 201 y otra HTTP 409 "Usuario se encuentra registrado"; existe 1 sola cuenta

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
