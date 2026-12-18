# TC-062: Sincronizar el ingreso guardado sin conexión

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 4)
- **Tiempo de ejecución:** 4657 ms
- **Trazabilidad:** HU-05 / AC-07
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** QR escaneado con conexión; luego la tablet pierde la red

**Pasos:** 1. Guardar placa, nota y 3 fotos. 2. Reiniciar la app. 3. Restablecer red.

**Datos:** ABC-123; 3 JPEG de 5 MB

**Resultado esperado:** 1 atención en servidor con placa, nota, 3 fotos y estado "En espera"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201; 3 captura(s)

## Archivos

![01-p1-sin-conexio-n.png](01-p1-sin-conexio-n.png)

![02-p1-1-cambio-s.png](02-p1-1-cambio-s.png)

![03-p1-final.png](03-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
