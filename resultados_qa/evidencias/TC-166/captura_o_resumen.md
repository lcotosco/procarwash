# TC-166: Resincronizar el estado al reconectar la app

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 120)
- **Tiempo de ejecución:** 5153 ms
- **Trazabilidad:** HU-03 / AC-07
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** App de Ana sin red desde las 10:20 mostrando "En lavado"; atención AT-500

**Pasos:** 1. Pasar AT-500 a "En secado" a las 10:25. 2. Restablecer la red de la app a las 10:30.

**Datos:** AT-500; "En secado"

**Resultado esperado:** Sin red la app muestra "En lavado" con hora 10:20; al reconectar muestra "En secado" sin recargar y con su hora de actualización

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 5 captura(s)

## Archivos

![01-p1-en-lavado.png](01-p1-en-lavado.png)

![02-p1-sin-conexio-n.png](02-p1-sin-conexio-n.png)

![03-p1-en-lavado.png](03-p1-en-lavado.png)

![04-p1-en-secado.png](04-p1-en-secado.png)

![05-p1-actualizado-a-las.png](05-p1-actualizado-a-las.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
