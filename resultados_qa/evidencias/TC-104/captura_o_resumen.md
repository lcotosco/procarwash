# TC-104: No enviar SMS si el push se entrega

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 111)
- **Tiempo de ejecución:** 67 ms
- **Trazabilidad:** HU-03 / AC-03
- **Tipo / técnica:** Positivo / Tabla de Decisión

**Precondiciones:** Push permitido; proveedor operativo; atención "En secado"

**Pasos:** 1. Guardar "Listo para recoger". 2. Esperar 60 s.

**Datos:** Celular 987654321

**Resultado esperado:** 1 push de finalización y 0 SMS

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
