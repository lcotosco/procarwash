# TC-038: Enviar SMS si falla el proveedor de push

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 72)
- **Tiempo de ejecución:** 88 ms
- **Trazabilidad:** HU-03 / AC-03
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Push permitido; proveedor simulado con error

**Pasos:** 1. Guardar "Listo para recoger".

**Datos:** Proveedor push responde HTTP 503

**Resultado esperado:** Llega 1 SMS; espera máxima de 30 s

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
