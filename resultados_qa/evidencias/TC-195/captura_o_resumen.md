# TC-195: Rechazar la corrección de una atención "Cerrado" o hacia un estado posterior

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 167)
- **Tiempo de ejecución:** 159 ms
- **Trazabilidad:** HU-08 / AC-15
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** AT-802 en "Cerrado" y AT-803 en "En lavado"; administrador autenticado

**Pasos:** 1. Corregir AT-802 a "En secado". 2. Corregir AT-803 a "Listo para recoger".

**Datos:** AT-802; AT-803; motivo "Prueba"

**Resultado esperado:** HTTP 409 en ambos; los estados no cambian y no se registra ninguna corrección

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
