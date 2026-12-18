# TC-003: Rechazar documentos fuera de longitud

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 173)
- **Tiempo de ejecución:** 209 ms
- **Trazabilidad:** HU-01 / AC-02
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Formulario "Crear cuenta" abierto

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos:** [1] DNI 4567891; [2] DNI 456789123; [3] CE 00123456; [4] CE 0012345678901

**Resultado esperado:** [1] a [4]: HTTP 422; no se crea cuenta

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
