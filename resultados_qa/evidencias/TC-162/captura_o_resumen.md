# TC-162: Impedir revertir una atención "Cerrado"

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 164)
- **Tiempo de ejecución:** 100 ms
- **Trazabilidad:** HU-02 / AC-13
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Atención AT-400 pagada y en "Cerrado"; administrador autenticado

**Pasos:** 1. Intentar revertir AT-400.

**Datos:** AT-400

**Resultado esperado:** HTTP 409; AT-400 sigue "Cerrado"; no se registra ninguna corrección

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
