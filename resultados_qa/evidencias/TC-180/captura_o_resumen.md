# TC-180: Numerar las boletas de forma correlativa sin repetir

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 6)
- **Tiempo de ejecución:** 227 ms
- **Trazabilidad:** HU-06 / AC-09
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** AT-703 Sedán Básico y AT-704 Sedán Completo "Listo para recoger"; 2 tablets de caja

**Pasos:** 1. Cobrar AT-703 en la caja 1 y AT-704 en la caja 2 a la vez.

**Datos:** Recibido 15.00 y 30.00

**Resultado esperado:** Se emiten 2 boletas con números consecutivos distintos (N y N+1), sin repetidos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
