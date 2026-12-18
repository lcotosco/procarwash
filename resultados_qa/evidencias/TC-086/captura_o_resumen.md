# TC-086: Cambiar la clave temporal en el primer ingreso

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 161)
- **Tiempo de ejecución:** 796 ms
- **Trazabilidad:** HU-08 / AC-04
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Cajero nuevo con clave temporal

**Pasos:** 1. Iniciar sesión. 2. Guardar clave nueva.

**Datos:** ***

**Resultado esperado:** HTTP 200; "Contraseña actualizada"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201; 1 captura(s)

## Archivos

![01-p1-contrasen-a-actualizada.png](01-p1-contrasen-a-actualizada.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
