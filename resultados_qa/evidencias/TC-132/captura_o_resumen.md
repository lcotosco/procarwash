# TC-132: Reintentar el SMS hasta 2 veces si el proveedor falla

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 113)
- **Tiempo de ejecución:** 99 ms
- **Trazabilidad:** HU-03 / AC-06
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Push no permitido; proveedor de SMS con fallo

**Pasos:** 1. Pasar la atención a "Listo para recoger".

**Datos:** Proveedor de SMS que falla 2 veces y acepta la 3.ª

**Resultado esperado:** 1 SMS entregado tras 2 reintentos; el cliente recibe un solo aviso

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
