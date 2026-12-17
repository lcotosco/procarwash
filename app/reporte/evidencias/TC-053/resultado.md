# TC-053: Rechazar QR reutilizado

**Resultado:** Aprobado (106 ms)

**Trazabilidad:** HU-05 / AC-03

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** QR que ya inició una atención

**Pasos:** 1. Escanear otra vez.

**Datos de Entrada:** Mismo QR

**Resultado Esperado:** HTTP 422 QR_ALREADY_USED; mensaje "QR no disponible"; no se crea otra atención

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
