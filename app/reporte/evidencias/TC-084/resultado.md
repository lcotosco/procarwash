# TC-084: Rechazar trabajador duplicado

**Resultado:** Aprobado (71 ms)

**Trazabilidad:** HU-08 / AC-02

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Existe el DNI 40112233

**Pasos:** 1. Registrarlo otra vez.

**Datos de Entrada:** DNI 40112233; rol Cajero

**Resultado Esperado:** HTTP 409; "Usuario se encuentra registrado"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
