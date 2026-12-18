# TC-193: Corregir la atención a un estado anterior con registro y aviso

**Resultado:** Aprobado (180 ms)

**Trazabilidad:** HU-08 / AC-15

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** AT-800 de Ana Pérez en "En secado"; administrador autenticado; push permitido

**Pasos:** 1. Llevar AT-800 a "En lavado" con motivo. 2. Consultar el registro de correcciones y el push.

**Datos de Entrada:** AT-800; motivo "Error del lavador"

**Resultado Esperado:** HTTP 200; AT-800 queda "En lavado"; el registro guarda el administrador, la fecha-hora y el motivo; el cliente recibe "Tu atención fue actualizada a 'En lavado'."

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
