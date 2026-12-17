# TC-169: Quitar la marca al cobrar

**Resultado:** Aprobado (114 ms)

**Trazabilidad:** HU-03 / AC-08

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** AT-501 Sedán Básico con AVISO_NO_ENTREGADO y la marca "⚠ Cliente sin notificar"; cajero autenticado

**Pasos:** 1. Pagar AT-501.

**Datos de Entrada:** Recibido 15.00

**Resultado Esperado:** Pago "Pagado"; atención "Cerrado"; la marca desaparece

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
