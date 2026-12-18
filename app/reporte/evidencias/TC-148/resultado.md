# TC-148: Cerrar las sesiones abiertas al cambiar la contraseña

**Resultado:** Aprobado (71 ms)

**Trazabilidad:** HU-01 / AC-13

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Ana Pérez con 2 sesiones abiertas (token T1 en el celular A y T2 en el celular B)

**Pasos:** 1. Solicitar recuperación. 2. Cambiar la clave con el enlace. 3. Consultar las reservas con T1 y con T2. 4. Iniciar sesión con la clave nueva.

**Datos de Entrada:** Clave nueva Nueva@27; T1; T2

**Resultado Esperado:** HTTP 401 con T1 y con T2; el inicio de sesión con Nueva@27 devuelve HTTP 200 con un token nuevo

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
