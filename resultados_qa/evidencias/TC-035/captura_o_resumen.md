# TC-035: Reflejar cada estado en la app del cliente

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 36)
- **Tiempo de ejecución:** 2413 ms
- **Trazabilidad:** HU-03 / AC-01
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Cliente con atención "En espera" y la pantalla abierta

**Pasos:** 1. Avanzar en la tablet por cada estado. 2. Cobrar en caja. 3. Observar la app.

**Datos:** En lavado, En secado, Listo para recoger, Cerrado

**Resultado esperado:** Cada estado aparece sin recargar en 5 s o menos desde que se guarda; no se muestran estados técnicos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 6 captura(s)

## Archivos

![01-p1-en-espera.png](01-p1-en-espera.png)

![02-p1-en-lavado.png](02-p1-en-lavado.png)

![03-p1-en-secado.png](03-p1-en-secado.png)

![04-p1-listo-para-recoger.png](04-p1-listo-para-recoger.png)

![05-p1-cerrado.png](05-p1-cerrado.png)

![06-p1-final.png](06-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
