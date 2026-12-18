# TC-002: Aceptar CE en sus longitudes límite

**Resultado:** Aprobado (151 ms)

**Trazabilidad:** HU-01 / AC-02

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** CE y correos sin registrar

**Pasos:** 1. Registrar con CE de 9. 2. Registrar otra cuenta con CE de 12.

**Datos de Entrada:** CE 001234567 (ce9@dominio.com) y CE 001234567890 (ce12@dominio.com); clave Lava@202

**Resultado Esperado:** HTTP 201 en ambos

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
