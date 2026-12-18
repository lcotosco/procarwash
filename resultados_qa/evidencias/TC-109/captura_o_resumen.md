# TC-109: Permitir recepción y caja al administrador

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 183)
- **Tiempo de ejecución:** 153 ms
- **Trazabilidad:** HU-05 / AC-01
- **Tipo / técnica:** Positivo / Tabla de Decisión

**Precondiciones:** Administrador en tablet reconocida; una reserva en ventana y una atención "Listo para recoger"

**Pasos:** 1. Registrar el ingreso. 2. Cobrar la atención.

**Datos:** ABC-123; Sedán Básico; recibido 15.00

**Resultado esperado:** Acceso permitido en ambos módulos; HTTP 201 en ingreso y pago

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
