# TC-071: Registrar un solo pago ante concurrencia

**Resultado:** Aprobado (143 ms)

**Trazabilidad:** HU-06 / AC-05

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Atención "Listo para recoger"; 2 tablets de caja

**Pasos:** 1. Confirmar el pago a la vez. 2. Repetir un toque.

**Datos de Entrada:** 2 peticiones simultáneas

**Resultado Esperado:** 1 pago y 1 boleta; la otra recibe HTTP 409

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
