# TC-196: Denegar la corrección a otros roles y exigir motivo

**Resultado:** Aprobado (135 ms)

**Trazabilidad:** HU-08 / AC-15

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** AT-804 en "En secado"; usuarios cajero, lavador asignado y administrador autenticados

**Pasos:** 1. El cajero y el lavador intentan corregir AT-804. 2. El administrador corrige AT-804 sin motivo.

**Datos de Entrada:** AT-804 a "En lavado"; motivo vacío

**Resultado Esperado:** HTTP 403 para el cajero y el lavador; HTTP 422 sin motivo; AT-804 sigue "En secado"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
