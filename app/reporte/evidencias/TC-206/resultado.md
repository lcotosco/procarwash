# TC-206: Elegir la reserva correcta cuando el cliente tiene dos a la misma hora

**Resultado:** Aprobado (113 ms)

**Trazabilidad:** HU-05 / AC-08

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Ana Pérez (DNI 45678912) con dos reservas de las 2026-12-15 10:00 (R-410 Sedán Básico con Juan Quispe y R-411 SUV Completo con Luis Rojas); QR ilegibles; recepcionista autenticada; reloj 09:55

**Pasos:** 1. Buscar manualmente por documento. 2. Seleccionar R-411. 3. Guardar la placa. 4. Consultar R-410.

**Datos de Entrada:** DNI 45678912; placa ABC-123

**Resultado Esperado:** La búsqueda lista las 2 reservas con su servicio y lavador; solo R-411 queda "En espera" con su lavador; R-410 sigue sin atención y con su QR disponible

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
