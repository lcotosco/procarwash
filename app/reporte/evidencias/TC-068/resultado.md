# TC-068: Rechazar efectivo insuficiente

**Resultado:** Aprobado (133 ms)

**Trazabilidad:** HU-06 / AC-03

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Sedán Básico "Listo para recoger"

**Pasos:** 1. Ingresar recibido. 2. Confirmar.

**Datos de Entrada:** Recibido 14.90

**Resultado Esperado:** HTTP 422; sigue "Pendiente"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
