# TC-004: Aceptar contraseña de 6 y de 8 caracteres

**Resultado:** Aprobado (150 ms)

**Trazabilidad:** HU-01 / AC-03

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Documentos y correos sin registrar

**Pasos:** 1. Registrar con la primera clave. 2. Registrar otra cuenta con la segunda.

**Datos de Entrada:** [1] DNI 45678001; clave6@dominio.com; clave Lav@26. [2] DNI 45678002; clave8@dominio.com; clave Lava@202

**Resultado Esperado:** HTTP 201 y "Registro exitoso" en ambos

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
