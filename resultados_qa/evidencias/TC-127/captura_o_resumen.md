# TC-127: Validar longitud máxima de nombre, apellidos y correo

- **Estado:** PASSED
- **Prioridad RBT:** P4 (orden 202)
- **Tiempo de ejecución:** 52 ms
- **Trazabilidad:** HU-01 / AC-03
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Formulario "Crear cuenta" abierto

**Pasos:** 1. Ejecutar una iteración por dato con el resto válido. 2. Registrar el veredicto de cada una.

**Datos:** [1] nombre de 60; [2] nombre de 61; [3] apellidos de 60; [4] apellidos de 61; [5] correo de 60; [6] correo de 61 caracteres

**Resultado esperado:** [1], [3] y [5]: HTTP 201. [2], [4] y [6]: HTTP 422 y no se crea cuenta

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
