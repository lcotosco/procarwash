# TC-036: Entregar push dentro del SLA

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 71)
- **Tiempo de ejecución:** 1072 ms
- **Trazabilidad:** HU-03 / AC-02
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Push permitido; red estable; entorno de carga

**Pasos:** 1. Generar 1000 cambios a "Listo para recoger". 2. Medir del guardado a la aceptación del proveedor.

**Datos:** 1000 atenciones

**Resultado esperado:** p99 menor o igual a 5 s

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
