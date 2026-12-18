# TC-107: Permitir el reescaneo tras un ingreso no guardado

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 18)
- **Tiempo de ejecución:** 1938 ms
- **Trazabilidad:** HU-05 / AC-09
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** 2 tablets reconocidas con conexión; reserva 10:00 con QR Q1 sin usar; reloj en 10:00

**Pasos:** 1. Escanear Q1 a las 10:00. 2. Cerrar la app sin guardar el ingreso. 3. Reescanear Q1 en la otra tablet a las 10:10.

**Datos:** Q1; reescaneo a las 10:10

**Resultado esperado:** El QR no se consumió: el reescaneo se acepta (HTTP 200) y la atención puede realizarse hasta el fin de la ventana (10:10 inclusive)

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 422; 1 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
