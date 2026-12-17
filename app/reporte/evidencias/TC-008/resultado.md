# TC-008: Rechazar documento ya registrado

**Resultado:** Aprobado (64 ms)

**Trazabilidad:** HU-01 / AC-05

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Existe cliente con DNI 45678912

**Pasos:** 1. Registrar otra cuenta con ese DNI.

**Datos de Entrada:** DNI 45678912; correo otro@dominio.com

**Resultado Esperado:** HTTP 409; "Usuario se encuentra registrado"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
