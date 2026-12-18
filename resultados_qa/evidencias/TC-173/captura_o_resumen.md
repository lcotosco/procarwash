# TC-173: Mostrar la atención al lavador cuando recepción confirma el ingreso

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 123)
- **Tiempo de ejecución:** 2428 ms
- **Trazabilidad:** HU-04 / AC-10
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Juan Quispe con su lista abierta en la tablet; reserva SUV Completo de las 10:00 asignada a él; reloj 09:58

**Pasos:** 1. La recepcionista escanea el QR y guarda la placa. 2. Observar la lista de Juan sin recargar.

**Datos:** Placa ABC-123

**Resultado esperado:** La lista de Juan muestra 1 atención "En espera" con "SUV" y "Completo" en 5 s o menos, sin recargar (mismo plazo de TC-035)

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 1 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
