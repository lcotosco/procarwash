# TC-208: Emitir la boleta con documento Carnet de Extranjería

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 195)
- **Tiempo de ejecución:** 145 ms
- **Trazabilidad:** HU-06 / AC-04
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** AT-703 Sedán Básico "Listo para recoger" de un cliente con CE 001234567 (placa XYZ-789); cajero autenticado

**Pasos:** 1. Pagar con el efectivo recibido. 2. Abrir la boleta.

**Datos:** CE 001234567; recibido 30.00; total 25.00

**Resultado esperado:** La boleta muestra el documento "CE 001234567" completo, con los ceros a la izquierda, placa XYZ-789, total 25.00, recibido 30.00 y vuelto 5.00

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
