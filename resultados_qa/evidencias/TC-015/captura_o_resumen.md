# TC-015: Rechazar enlace ya utilizado

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 46)
- **Tiempo de ejecución:** 129 ms
- **Trazabilidad:** HU-01 / AC-09
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Enlace usado hace 2 minutos

**Pasos:** 1. Abrir el mismo enlace otra vez.

**Datos:** Nueva clave Auto#28

**Resultado esperado:** HTTP 410; "Enlace caducado y/o utilizado"; la clave no cambia

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 202, 410

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
