# TC-169: Quitar la marca al cobrar

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 192)
- **Tiempo de ejecución:** 105 ms
- **Trazabilidad:** HU-03 / AC-08
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** AT-501 Sedán Básico con AVISO_NO_ENTREGADO y la marca "⚠ Cliente sin notificar"; cajero autenticado

**Pasos:** 1. Pagar AT-501.

**Datos:** Recibido 15.00

**Resultado esperado:** Pago "Pagado"; atención "Cerrado"; la marca desaparece

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
