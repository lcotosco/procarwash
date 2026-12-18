# TC-002: Aceptar CE en sus longitudes límite

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 172)
- **Tiempo de ejecución:** 151 ms
- **Trazabilidad:** HU-01 / AC-02
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** CE y correos sin registrar

**Pasos:** 1. Registrar con CE de 9. 2. Registrar otra cuenta con CE de 12.

**Datos:** CE 001234567 (ce9@dominio.com) y CE 001234567890 (ce12@dominio.com); clave ***

**Resultado esperado:** HTTP 201 en ambos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
