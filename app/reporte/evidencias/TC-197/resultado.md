# TC-197: Registrar una tablet reconocida

**Resultado:** Aprobado (98 ms)

**Trazabilidad:** HU-08 / AC-16

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Administrador autenticado; tablet TAB-05 no registrada; lavador Juan Quispe activo

**Pasos:** 1. Iniciar sesión con Juan desde TAB-05. 2. El administrador registra TAB-05. 3. Iniciar sesión otra vez desde TAB-05.

**Datos de Entrada:** TAB-05; DNI 40112233

**Resultado Esperado:** Antes de registrarla HTTP 403; después HTTP 200

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
