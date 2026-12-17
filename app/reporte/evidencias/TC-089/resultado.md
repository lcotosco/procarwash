# TC-089: Restablecer clave por el administrador

**Resultado:** Aprobado (135 ms)

**Trazabilidad:** HU-08 / AC-05

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Recepcionista activo que olvidó su clave

**Pasos:** 1. Administrador restablece. 2. Trabajador ingresa con la temporal.

**Datos de Entrada:** Usuario 40112277

**Resultado Esperado:** Ingresa y debe cambiarla; la anterior ya no funciona

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
