# TC-105: Enviar SMS si el push no responde

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 73)
- **Tiempo de ejecución:** 110 ms
- **Trazabilidad:** HU-03 / AC-03
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Push permitido; proveedor simulado sin respuesta

**Pasos:** 1. Guardar "Listo para recoger". 2. Medir el envío del SMS.

**Datos:** Espera de 30 s

**Resultado esperado:** 1 SMS entre 30 y 35 s desde el guardado, sin respuesta del push

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
