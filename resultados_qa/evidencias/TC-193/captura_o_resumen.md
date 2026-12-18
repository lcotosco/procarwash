# TC-193: Corregir la atención a un estado anterior con registro y aviso

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 107)
- **Tiempo de ejecución:** 180 ms
- **Trazabilidad:** HU-08 / AC-15
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** AT-800 de Ana Pérez en "En secado"; administrador autenticado; push permitido

**Pasos:** 1. Llevar AT-800 a "En lavado" con motivo. 2. Consultar el registro de correcciones y el push.

**Datos:** AT-800; motivo "Error del lavador"

**Resultado esperado:** HTTP 200; AT-800 queda "En lavado"; el registro guarda el administrador, la fecha-hora y el motivo; el cliente recibe "Tu atención fue actualizada a 'En lavado'."

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
