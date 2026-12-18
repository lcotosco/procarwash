# TC-015: Rechazar enlace ya utilizado

**Resultado:** Aprobado (129 ms)

**Trazabilidad:** HU-01 / AC-09

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Enlace usado hace 2 minutos

**Pasos:** 1. Abrir el mismo enlace otra vez.

**Datos de Entrada:** Nueva clave Auto#28

**Resultado Esperado:** HTTP 410; "Enlace caducado y/o utilizado"; la clave no cambia

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
