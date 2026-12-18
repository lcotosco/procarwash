# TC-162: Impedir revertir una atención "Cerrado"

**Resultado:** Aprobado (100 ms)

**Trazabilidad:** HU-02 / AC-13

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Atención AT-400 pagada y en "Cerrado"; administrador autenticado

**Pasos:** 1. Intentar revertir AT-400.

**Datos de Entrada:** AT-400

**Resultado Esperado:** HTTP 409; AT-400 sigue "Cerrado"; no se registra ninguna corrección

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
