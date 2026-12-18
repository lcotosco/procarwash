# TC-005: Rechazar contraseña de 5 y de 9 caracteres

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 175)
- **Tiempo de ejecución:** 27 ms
- **Trazabilidad:** HU-01 / AC-03
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Formulario "Crear cuenta" abierto

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos:** [1] La@26 (5 caracteres); [2] ***6 (9)

**Resultado esperado:** [1] y [2]: HTTP 422; "Contraseña no cumple formato"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
