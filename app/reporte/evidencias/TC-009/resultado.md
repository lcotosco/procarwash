# TC-009: Rechazar correo ya registrado en otro documento

**Resultado:** Aprobado (57 ms)

**Trazabilidad:** HU-01 / AC-05

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Existe cliente con ana.perez@dominio.com

**Pasos:** 1. Registrar otra cuenta con ese correo.

**Datos de Entrada:** DNI 71234567; ana.perez@dominio.com

**Resultado Esperado:** HTTP 409; no se crea cuenta; "Usuario se encuentra registrado"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
