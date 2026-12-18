# TC-003: Rechazar documentos fuera de longitud

**Resultado:** Aprobado (209 ms)

**Trazabilidad:** HU-01 / AC-02

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Formulario "Crear cuenta" abierto

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos de Entrada:** [1] DNI 4567891; [2] DNI 456789123; [3] CE 00123456; [4] CE 0012345678901

**Resultado Esperado:** [1] a [4]: HTTP 422; no se crea cuenta

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
