# TC-151: Rechazar como cliente el documento de un trabajador activo o inactivo

**Resultado:** Aprobado (141 ms)

**Trazabilidad:** HU-01 / AC-15

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Trabajadores Juan Quispe (DNI 40112233, "Activo") y Pedro Díaz (DNI 40112244, "Inactivo"); ningún cliente con esos documentos

**Pasos:** 1. Registrar como cliente el DNI 40112233. 2. Registrar como cliente el DNI 40112244.

**Datos de Entrada:** DNI 40112233 con juan.cliente@dominio.com; DNI 40112244 con pedro.cliente@dominio.com; clave Lava@202

**Resultado Esperado:** HTTP 409 en ambos; "Usuario se encuentra registrado"; no se crea ninguna cuenta de cliente

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
