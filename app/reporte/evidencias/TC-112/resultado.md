# TC-112: Aceptar clave de trabajador de 6 y de 8 caracteres

**Resultado:** Aprobado (116 ms)

**Trazabilidad:** HU-08 / AC-04

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Dos trabajadores con clave temporal

**Pasos:** 1. Cada uno inicia sesión y guarda su clave nueva.

**Datos de Entrada:** [1] Lav@26; [2] Caja@202

**Resultado Esperado:** HTTP 200 y "Contraseña actualizada" en ambos

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
