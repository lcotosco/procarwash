# TC-053: Rechazar QR reutilizado

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 51)
- **Tiempo de ejecución:** 91 ms
- **Trazabilidad:** HU-05 / AC-03
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** QR que ya inició una atención

**Pasos:** 1. Escanear otra vez.

**Datos:** Mismo QR

**Resultado esperado:** HTTP 422 QR_ALREADY_USED; mensaje "QR no disponible"; no se crea otra atención

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
