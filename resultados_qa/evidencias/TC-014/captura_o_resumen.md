# TC-014: Validar vigencia del enlace de recuperación

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 33)
- **Tiempo de ejecución:** 129 ms
- **Trazabilidad:** HU-01 / AC-09
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Clientes DNI 45678912 y 45678002 con clave ***; un enlace sin usar para cada uno; reloj del servidor fijo en 14:59 desde la emisión para el primero y en 15:01 para el segundo

**Pasos:** 1. Abrir cada enlace. 2. Guardar clave nueva. 3. En cada cuenta, iniciar sesión con la clave anterior y con la nueva.

**Datos:** Nueva clave Auto#27

**Resultado esperado:** 14:59: HTTP 200, la clave nueva funciona y la anterior da HTTP 401; 15:01: HTTP 410 "Enlace caducado y/o utilizado" y la clave anterior sigue vigente

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 202, 410

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
