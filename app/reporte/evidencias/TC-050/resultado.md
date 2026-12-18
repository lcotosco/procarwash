# TC-050: Registrar el ingreso con evidencia

**Resultado:** Aprobado (165 ms)

**Trazabilidad:** HU-05 / AC-02

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Reserva 10:00; hora 09:55; recepcionista autenticado

**Pasos:** 1. Escanear QR. 2. Ingresar placa y nota. 3. Adjuntar fotos. 4. Guardar.

**Datos de Entrada:** ABC-123; nota "Rayón puerta izquierda"; 2 fotos JPEG de 2 MB

**Resultado Esperado:** HTTP 201; atención "En espera"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
