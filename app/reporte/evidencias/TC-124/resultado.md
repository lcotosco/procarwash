# TC-124: Reiniciar el contador de intentos con un inicio exitoso

**Resultado:** Aprobado (105 ms)

**Trazabilidad:** HU-01 / AC-10

**Tipo:** Positivo

**Técnica:** Transición de estados

**Precondiciones:** Cliente registrado con 2 intentos fallidos

**Pasos:** 1. Iniciar sesión con la clave correcta. 2. Fallar 2 veces más. 3. Iniciar con la clave correcta.

**Datos de Entrada:** DNI 45678912; clave Lava@202 y Lava@999

**Resultado Esperado:** HTTP 200 en los pasos 1 y 3; la cuenta no se bloquea

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
