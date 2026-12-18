# TC-119: Rechazar contraseña fuera de política al recuperar

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 92)
- **Tiempo de ejecución:** 64 ms
- **Trazabilidad:** HU-01 / AC-09
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Cliente DNI 45678912 con clave ***; un enlace vigente sin usar por iteración

**Pasos:** 1. Ejecutar una iteración independiente por cada dato. 2. Registrar el veredicto de cada iteración. 3. Iniciar sesión con la clave anterior.

**Datos:** [1] La@26 (5); [2] ***6 (9); [3] Lava2026 (sin especial)

**Resultado esperado:** [1] a [3]: HTTP 422 "Contraseña no cumple formato"; la clave anterior sigue vigente

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 202, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
