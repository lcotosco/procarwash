# TC-050: Registrar el ingreso con evidencia

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 10)
- **Tiempo de ejecución:** 165 ms
- **Trazabilidad:** HU-05 / AC-02
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** Reserva 10:00; hora 09:55; recepcionista autenticado

**Pasos:** 1. Escanear QR. 2. Ingresar placa y nota. 3. Adjuntar fotos. 4. Guardar.

**Datos:** ABC-123; nota "Rayón puerta izquierda"; 2 fotos JPEG de 2 MB

**Resultado esperado:** HTTP 201; atención "En espera"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
