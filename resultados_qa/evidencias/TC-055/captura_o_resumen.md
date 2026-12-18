# TC-055: Exigir la placa

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 178)
- **Tiempo de ejecución:** 862 ms
- **Trazabilidad:** HU-05 / AC-04
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** QR escaneado

**Pasos:** 1. Dejar la placa vacía. 2. Continuar.

**Datos:** Placa vacía

**Resultado esperado:** "Para continuar, debe ingresar placa del automóvil"; no avanza

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201; 2 captura(s)

## Archivos

![01-p1-para-continuar-debe-ingresar-placa-de.png](01-p1-para-continuar-debe-ingresar-placa-de.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
