# TC-171: Medir el SLA del push solo con la tablet sincronizada

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 122)
- **Tiempo de ejecución:** 79 ms
- **Trazabilidad:** HU-03 / AC-09
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Tablet del lavador sin red; push permitido; atención AT-503 "En secado"

**Pasos:** 1. Guardar "Listo para recoger" sin red. 2. Restablecer la red a las 10:40:00. 3. Medir el push.

**Datos:** AT-503

**Resultado esperado:** No se envía ningún aviso antes de sincronizar; el servidor confirma el cambio a las 10:40:00 y el proveedor acepta el push en 5 s o menos desde esa confirmación

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
