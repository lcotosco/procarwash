# TC-047: Aplicar una vez el doble toque en Guardar

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 138)
- **Tiempo de ejecución:** 906 ms
- **Trazabilidad:** HU-04 / AC-03
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Atención "En espera"

**Pasos:** 1. Presionar "Guardar" 2 veces seguidas.

**Datos:** Misma idempotency_key; En lavado

**Resultado esperado:** 1 solo cambio registrado

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 2 captura(s)

## Archivos

![01-p1-se-guardo-correctamente.png](01-p1-se-guardo-correctamente.png)

![02-p1-en-lavado.png](02-p1-en-lavado.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
