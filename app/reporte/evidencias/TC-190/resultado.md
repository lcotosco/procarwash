# TC-190: Desbloquear al trabajador restableciendo su clave

**Resultado:** Aprobado (197 ms)

**Trazabilidad:** HU-08 / AC-12

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Cajero DNI 40112267 bloqueado; administrador autenticado

**Pasos:** 1. El administrador restablece la clave. 2. El cajero inicia sesión con la clave temporal e intenta invocar caja. 3. El cajero guarda su clave nueva. 4. El cajero inicia sesión con la clave anterior Caja@26.

**Datos de Entrada:** Clave nueva Caja@27

**Resultado Esperado:** El ingreso con la temporal solo permite cambiar la clave (HTTP 403 PASSWORD_CHANGE_REQUIRED en otras acciones); luego accede con Caja@27; Caja@26 ya no funciona; el contador vuelve a 0

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
