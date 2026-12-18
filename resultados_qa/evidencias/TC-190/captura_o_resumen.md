# TC-190: Desbloquear al trabajador restableciendo su clave

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 105)
- **Tiempo de ejecución:** 198 ms
- **Trazabilidad:** HU-08 / AC-12
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Cajero DNI 40112267 bloqueado; administrador autenticado

**Pasos:** 1. El administrador restablece la clave. 2. El cajero inicia sesión con la clave temporal e intenta invocar caja. 3. El cajero guarda su clave nueva. 4. El cajero inicia sesión con la clave anterior ***.

**Datos:** Clave nueva Caja@27

**Resultado esperado:** El ingreso con la temporal solo permite cambiar la clave (HTTP 403 PASSWORD_CHANGE_REQUIRED en otras acciones); luego accede con Caja@27; *** ya no funciona; el contador vuelve a 0

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 403

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
