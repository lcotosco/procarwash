# TC-120: No duplicar el aviso si el push responde tarde

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 74)
- **Tiempo de ejecución:** 117 ms
- **Trazabilidad:** HU-03 / AC-03
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Push permitido; proveedor simulado que responde con éxito a los 35 s; atención "En secado"

**Pasos:** 1. Guardar "Listo para recoger". 2. Esperar 60 s. 3. Contar los avisos recibidos.

**Datos:** Respuesta del push a los 35 s

**Resultado esperado:** El cliente recibe un solo aviso, el SMS; el push tardío no se entrega

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
