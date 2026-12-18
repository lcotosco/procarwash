# TC-071: Registrar un solo pago ante concurrencia

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 5)
- **Tiempo de ejecución:** 143 ms
- **Trazabilidad:** HU-06 / AC-05
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Atención "Listo para recoger"; 2 tablets de caja

**Pasos:** 1. Confirmar el pago a la vez. 2. Repetir un toque.

**Datos:** 2 peticiones simultáneas

**Resultado esperado:** 1 pago y 1 boleta; la otra recibe HTTP 409

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
