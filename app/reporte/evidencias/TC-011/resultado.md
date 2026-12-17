# TC-011: Iniciar sesión con credenciales correctas

**Resultado:** Aprobado (47 ms)

**Trazabilidad:** HU-01 / AC-07

**Tipo:** Positivo

**Técnica:** EP

**Precondiciones:** Cliente DNI 45678912 con clave Lava@202

**Pasos:** 1. Elegir DNI. 2. Ingresar número y clave. 3. Iniciar sesión.

**Datos de Entrada:** DNI 45678912; Lava@202

**Resultado Esperado:** HTTP 200; ingresa sin pedir segundo factor

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
