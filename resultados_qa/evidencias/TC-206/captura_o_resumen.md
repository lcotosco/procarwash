# TC-206: Elegir la reserva correcta cuando el cliente tiene dos a la misma hora

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 125)
- **Tiempo de ejecución:** 144 ms
- **Trazabilidad:** HU-05 / AC-08
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Ana Pérez (DNI 45678912) con dos reservas de las 2026-12-15 10:00 (R-410 Sedán Básico con Juan Quispe y R-411 SUV Completo con Luis Rojas); QR ilegibles; recepcionista autenticada; reloj 09:55

**Pasos:** 1. Buscar manualmente por documento. 2. Seleccionar R-411. 3. Guardar la placa. 4. Consultar R-410.

**Datos:** DNI 45678912; placa ABC-123

**Resultado esperado:** La búsqueda lista las 2 reservas con su servicio y lavador; solo R-411 queda "En espera" con su lavador; R-410 sigue sin atención y con su QR disponible

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
