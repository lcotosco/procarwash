# TC-202: Mantener el bloqueo del trabajador pasada 1 hora

**Resultado:** Aprobado (70 ms)

**Trazabilidad:** HU-08 / AC-12

**Tipo:** Negativo

**Técnica:** BVA

**Precondiciones:** Cajero DNI 40112267 (clave Caja@26) bloqueado a las 08:00 tras 3 intentos fallidos; reloj controlado; tablet reconocida

**Pasos:** 1. Con el reloj en 09:00:01 iniciar sesión con la clave correcta. 2. Con el reloj en 2026-12-18 08:00 iniciar sesión con la clave correcta.

**Datos de Entrada:** DNI 40112267; clave Caja@26

**Resultado Esperado:** [1] y [2]: HTTP 423 "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"; el bloqueo no vence con el tiempo y solo se levanta al restablecer la clave el administrador

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
