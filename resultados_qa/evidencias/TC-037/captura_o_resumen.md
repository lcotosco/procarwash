# TC-037: Enviar SMS si el push no está permitido

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 109)
- **Tiempo de ejecución:** 76 ms
- **Trazabilidad:** HU-03 / AC-03
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Permiso push denegado; celular 987654321

**Pasos:** 1. Guardar "Listo para recoger".

**Datos:** Celular 987654321

**Resultado esperado:** No hay push; llega 1 SMS

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
