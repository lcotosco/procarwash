# TC-068: Rechazar efectivo insuficiente

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 57)
- **Tiempo de ejecución:** 133 ms
- **Trazabilidad:** HU-06 / AC-03
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Sedán Básico "Listo para recoger"

**Pasos:** 1. Ingresar recibido. 2. Confirmar.

**Datos:** Recibido 14.90

**Resultado esperado:** HTTP 422; sigue "Pendiente"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
