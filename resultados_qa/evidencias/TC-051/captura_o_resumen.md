# TC-051: Aceptar escaneo en los bordes de la ventana

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 83)
- **Tiempo de ejecución:** 112 ms
- **Trazabilidad:** HU-05 / AC-02
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Dos reservas de las 10:00 sin escanear

**Pasos:** 1. Escanear una a las 09:45 y otra a las 10:10.

**Datos:** 09:45; 10:10

**Resultado esperado:** HTTP 200 en ambas

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
