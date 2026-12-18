# TC-167: Dejar el aviso en AVISO_NO_ENTREGADO si fallan los 3 envíos de SMS

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 121)
- **Tiempo de ejecución:** 90 ms
- **Trazabilidad:** HU-03 / AC-08
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** Permiso push denegado; proveedor de SMS simulado con error; AT-501 "En secado" de Ana Pérez

**Pasos:** 1. Guardar "Listo para recoger". 2. Esperar los 2 reintentos del SMS. 3. Consultar la app del cliente.

**Datos:** AT-501; celular 987654321

**Resultado esperado:** Hay 3 envíos de SMS fallidos; el aviso queda en AVISO_NO_ENTREGADO; la atención sigue en "Listo para recoger" y la app la muestra con su hora de actualización

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
