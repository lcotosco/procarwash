# TC-131: Mostrar la última hora de actualización sin conexión

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 191)
- **Tiempo de ejecución:** 5524 ms
- **Trazabilidad:** HU-03 / AC-05
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Cliente con atención "En lavado"; app sin conexión

**Pasos:** 1. Cortar la conexión de la app. 2. Abrir el seguimiento. 3. Restablecer la conexión.

**Datos:** Atención "En lavado"

**Resultado esperado:** Se muestra el último estado con su hora de actualización; al reconectar se resincroniza sin recargar

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 5 captura(s)

## Archivos

![01-p1-en-lavado.png](01-p1-en-lavado.png)

![02-p1-actualizado-a-las.png](02-p1-actualizado-a-las.png)

![03-p1-sin-conexio-n-u-ltimo-estado-actualiz.png](03-p1-sin-conexio-n-u-ltimo-estado-actualiz.png)

![04-p1-en-lavado.png](04-p1-en-lavado.png)

![05-p1-final.png](05-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
