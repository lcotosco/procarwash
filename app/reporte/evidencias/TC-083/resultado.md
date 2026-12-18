# TC-083: Rechazar documento o correo inválidos

**Resultado:** Aprobado (53 ms)

**Trazabilidad:** HU-08 / AC-01

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Administrador autenticado

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos de Entrada:** [1] DNI 4011223; [2] CE 00123456; [3] correo juan@

**Resultado Esperado:** [1] a [3]: HTTP 422; no se crea usuario

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
