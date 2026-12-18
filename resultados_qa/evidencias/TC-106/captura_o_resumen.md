# TC-106: Crear una sola atención ante doble Guardar sin conexión

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 17)
- **Tiempo de ejecución:** 2133 ms
- **Trazabilidad:** HU-05 / AC-07
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** QR escaneado con conexión; luego la tablet pierde la red

**Pasos:** 1. Presionar "Guardar" 2 veces. 2. Restablecer red.

**Datos:** ABC-123; 1 JPEG de 2 MB

**Resultado esperado:** 1 sola atención en el servidor con su foto

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201; 2 captura(s)

## Archivos

![01-p1-1-cambio-s.png](01-p1-1-cambio-s.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
