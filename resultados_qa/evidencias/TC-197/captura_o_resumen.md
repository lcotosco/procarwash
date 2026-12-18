# TC-197: Registrar una tablet reconocida

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 69)
- **Tiempo de ejecución:** 98 ms
- **Trazabilidad:** HU-08 / AC-16
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Administrador autenticado; tablet TAB-05 no registrada; lavador Juan Quispe activo

**Pasos:** 1. Iniciar sesión con Juan desde TAB-05. 2. El administrador registra TAB-05. 3. Iniciar sesión otra vez desde TAB-05.

**Datos:** TAB-05; DNI 40112233

**Resultado esperado:** Antes de registrarla HTTP 403; después HTTP 200

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
