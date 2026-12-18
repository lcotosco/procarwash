# TC-134: Rechazar placa con formato inválido y pasar a mayúsculas

**Resultado:** Aprobado (122 ms)

**Trazabilidad:** HU-05 / AC-05

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Dos QR válidos de reservas de las 10:00, sin atención; reloj en 09:55

**Pasos:** 1. Ejecutar una iteración independiente por dato, cada una con su propio QR escaneado. 2. Registrar el veredicto de cada iteración.

**Datos de Entrada:** [1] abc-123; [2] AB#-123

**Resultado Esperado:** [1]: HTTP 201 con placa "ABC-123". [2]: HTTP 422 y "Placa con formato inválido"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
