# TC-208: Emitir la boleta con documento Carnet de Extranjería

**Resultado:** Aprobado (145 ms)

**Trazabilidad:** HU-06 / AC-04

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** AT-703 Sedán Básico "Listo para recoger" de un cliente con CE 001234567 (placa XYZ-789); cajero autenticado

**Pasos:** 1. Pagar con el efectivo recibido. 2. Abrir la boleta.

**Datos de Entrada:** CE 001234567; recibido 30.00; total 25.00

**Resultado Esperado:** La boleta muestra el documento "CE 001234567" completo, con los ceros a la izquierda, placa XYZ-789, total 25.00, recibido 30.00 y vuelto 5.00

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
