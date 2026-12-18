# TC-123: Bloquear la cuenta tras 3 intentos fallidos

**Resultado:** Aprobado (119 ms)

**Trazabilidad:** HU-01 / AC-10

**Tipo:** Negativo

**Técnica:** Transición de estados

**Precondiciones:** Cliente registrado, DNI 45678912

**Pasos:** 1. Iniciar sesión 3 veces con clave incorrecta. 2. Intentar un 4.º inicio con la clave correcta.

**Datos de Entrada:** DNI 45678912; clave incorrecta Lava@999; clave correcta Lava@202

**Resultado Esperado:** Intentos 1 a 3: HTTP 401 con mensaje genérico. 4.º intento: HTTP 423 y "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
