# TC-054: Crear una sola atención ante guardado simultáneo en dos tablets

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 25)
- **Tiempo de ejecución:** 134 ms
- **Trazabilidad:** HU-05 / AC-03
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** QR válido sin usar de la reserva de las 10:00; 2 tablets reconocidas con conexión; reloj en 10:00

**Pasos:** 1. Escanear el mismo QR en ambas tablets. 2. Guardar a la vez la placa desde ambas.

**Datos:** ABC-123; 2 peticiones de guardado simultáneas

**Resultado esperado:** Ambos escaneos dan HTTP 200 porque el QR no se consume al escanear; 1 guardado da HTTP 201 y la otra tablet recibe HTTP 422 "QR no disponible"; existe 1 sola atención

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
