# TC-095: Reactivar un usuario inactivo

**Resultado:** Aprobado (116 ms)

**Trazabilidad:** HU-08 / AC-07

**Tipo:** Positivo

**Técnica:** EP

**Precondiciones:** Cajero "Inactivo" que tenía la clave Caja@26

**Pasos:** 1. Administrador lo cambia a "Activo". 2. Iniciar sesión con la clave anterior. 3. Iniciar sesión con la clave temporal recibida.

**Datos de Entrada:** Usuario 40112266

**Resultado Esperado:** Reactivación HTTP 200 y se emite una clave temporal; la clave anterior da HTTP 401; con la temporal ingresa y debe cambiarla

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
