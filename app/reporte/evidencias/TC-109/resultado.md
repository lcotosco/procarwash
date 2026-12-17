# TC-109: Permitir recepción y caja al administrador

**Resultado:** Aprobado (177 ms)

**Trazabilidad:** HU-05 / AC-01

**Tipo:** Positivo

**Técnica:** Tabla de Decisión

**Precondiciones:** Administrador en tablet reconocida; una reserva en ventana y una atención "Listo para recoger"

**Pasos:** 1. Registrar el ingreso. 2. Cobrar la atención.

**Datos de Entrada:** ABC-123; Sedán Básico; recibido 15.00

**Resultado Esperado:** Acceso permitido en ambos módulos; HTTP 201 en ingreso y pago

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
