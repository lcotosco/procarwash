# TC-092: Impedir quedar con menos de 2 administradores

**Resultado:** Aprobado (74 ms)

**Trazabilidad:** HU-08 / AC-06

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** 2 administradores activos

**Pasos:** 1. Cambiar uno a "Inactivo".

**Datos de Entrada:** Administrador DNI 40112299

**Resultado Esperado:** HTTP 409 "Debe haber al menos 2 administradores activos"; sigue "Activo"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
