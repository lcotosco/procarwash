# TC-144: Levantar el bloqueo pasada 1 hora

**Resultado:** Aprobado (62 ms)

**Trazabilidad:** HU-01 / AC-12

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Cuenta de Ana Pérez (DNI 45678912, clave Lava@202) bloqueada a las 08:00 tras 3 intentos fallidos; reloj controlado

**Pasos:** 1. Con el reloj en 08:59:59 iniciar sesión con la clave correcta. 2. Con el reloj en 09:00:01 iniciar sesión con la clave correcta.

**Datos de Entrada:** DNI 45678912; clave Lava@202

**Resultado Esperado:** [1] HTTP 423 "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"; [2] HTTP 200 y el contador de intentos vuelve a 0

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
