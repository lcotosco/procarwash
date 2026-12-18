# TC-112: Aceptar clave de trabajador de 6 y de 8 caracteres

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 185)
- **Tiempo de ejecución:** 116 ms
- **Trazabilidad:** HU-08 / AC-04
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Dos trabajadores con clave temporal

**Pasos:** 1. Cada uno inicia sesión y guarda su clave nueva.

**Datos:** [1] ***; [2] Caja@202

**Resultado esperado:** HTTP 200 y "Contraseña actualizada" en ambos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
