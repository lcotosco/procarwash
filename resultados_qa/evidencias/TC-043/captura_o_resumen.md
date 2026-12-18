# TC-043: Avanzar en la secuencia completa

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 49)
- **Tiempo de ejecución:** 125 ms
- **Trazabilidad:** HU-04 / AC-02
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Atención asignada "En espera"

**Pasos:** 1. Guardar "En lavado". 2. Guardar "En secado". 3. Guardar "Listo para recoger".

**Datos:** 3 cambios

**Resultado esperado:** HTTP 200 en cada uno; "Se guardó correctamente"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
