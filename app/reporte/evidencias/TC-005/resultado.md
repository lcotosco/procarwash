# TC-005: Rechazar contraseña de 5 y de 9 caracteres

**Resultado:** Aprobado (23 ms)

**Trazabilidad:** HU-01 / AC-03

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Formulario "Crear cuenta" abierto

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos de Entrada:** [1] La@26 (5 caracteres); [2] Lava@2026 (9)

**Resultado Esperado:** [1] y [2]: HTTP 422; "Contraseña no cumple formato"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
