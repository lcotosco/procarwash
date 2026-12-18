# TC-176: Rechazar el reescaneo fuera de la ventana tras un ingreso no guardado

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 100)
- **Tiempo de ejecución:** 68 ms
- **Trazabilidad:** HU-05 / AC-09
- **Tipo / técnica:** Negativo / BVA

**Precondiciones:** Reserva de las 10:00 con QR Q1 sin usar; tablet con conexión

**Pasos:** 1. Escanear Q1 a las 09:58. 2. Cerrar la app sin guardar el ingreso. 3. Reescanear Q1 a las 10:11.

**Datos:** Q1

**Resultado esperado:** El reescaneo da HTTP 422 "QR fuera del horario de atención" y no se crea atención

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
