# TC-145: Levantar el bloqueo al cambiar la contraseña con el enlace

**Resultado:** Aprobado (74 ms)

**Trazabilidad:** HU-01 / AC-12

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Cuenta de Ana Pérez bloqueada hace 10 minutos; correo ana.perez@dominio.com registrado

**Pasos:** 1. Solicitar recuperación con el correo. 2. Abrir el enlace recibido y guardar la clave nueva. 3. Iniciar sesión con la clave nueva.

**Datos de Entrada:** ana.perez@dominio.com; clave nueva Nueva@27

**Resultado Esperado:** HTTP 200 al iniciar sesión sin esperar 1 hora; contador de intentos en 0

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
