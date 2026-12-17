# TC-168: Marcar en caja "⚠ Cliente sin notificar"

**Resultado:** Aprobado (655 ms)

**Trazabilidad:** HU-03 / AC-08

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** AT-501 con AVISO_NO_ENTREGADO y AT-502 con aviso entregado, ambas en "Listo para recoger"; cajero autenticado

**Pasos:** 1. Abrir la lista de cobros en la tablet de caja.

**Datos de Entrada:** AT-501 (placa ABC-123); AT-502 (placa XYZ-789)

**Resultado Esperado:** AT-501 muestra "⚠ Cliente sin notificar" y AT-502 no la muestra

## Evidencias

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
