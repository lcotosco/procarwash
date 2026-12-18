# TC-113: Aceptar el enlace a los 15 minutos exactos

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 189)
- **Tiempo de ejecución:** 59 ms
- **Trazabilidad:** HU-01 / AC-09
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Enlace sin usar; reloj del servidor fijo en 15:00 exactos desde la emisión mientras se abre y se guarda

**Pasos:** 1. Abrir el enlace. 2. Guardar clave nueva.

**Datos:** Nueva clave Auto#29

**Resultado esperado:** HTTP 200; la contraseña se actualiza

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 202

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
