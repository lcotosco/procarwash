# TC-086: Cambiar la clave temporal en el primer ingreso

**Resultado:** Aprobado (796 ms)

**Trazabilidad:** HU-08 / AC-04

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Cajero nuevo con clave temporal

**Pasos:** 1. Iniciar sesión. 2. Guardar clave nueva.

**Datos de Entrada:** Caja@26

**Resultado Esperado:** HTTP 200; "Contraseña actualizada"

## Evidencias

![01-p1-contrasen-a-actualizada.png](01-p1-contrasen-a-actualizada.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
