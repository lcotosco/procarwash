# TC-091: Permitir baja con 3 administradores

**Resultado:** Aprobado (85 ms)

**Trazabilidad:** HU-08 / AC-06

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** 3 administradores activos

**Pasos:** 1. Cambiar uno a "Inactivo".

**Datos de Entrada:** Administrador DNI 40112288

**Resultado Esperado:** HTTP 200; quedan 2

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
