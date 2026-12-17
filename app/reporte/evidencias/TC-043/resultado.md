# TC-043: Avanzar en la secuencia completa

**Resultado:** Aprobado (165 ms)

**Trazabilidad:** HU-04 / AC-02

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Atención asignada "En espera"

**Pasos:** 1. Guardar "En lavado". 2. Guardar "En secado". 3. Guardar "Listo para recoger".

**Datos de Entrada:** 3 cambios

**Resultado Esperado:** HTTP 200 en cada uno; "Se guardó correctamente"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
