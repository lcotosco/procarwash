# TC-117: Crear una sola cuenta ante registros simultáneos

**Resultado:** Aprobado (41 ms)

**Trazabilidad:** HU-01 / AC-05

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** DNI 45678099 sin registrar; 2 dispositivos con el formulario completo

**Pasos:** 1. Presionar "Registrar" en ambos a la vez. 2. Contar las cuentas.

**Datos de Entrada:** DNI 45678099 en ambos; correos uno@dominio.com y dos@dominio.com; idempotency_key distintas

**Resultado Esperado:** Una HTTP 201 y otra HTTP 409 "Usuario se encuentra registrado"; existe 1 sola cuenta

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
