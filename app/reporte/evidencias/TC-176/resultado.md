# TC-176: Rechazar el reescaneo fuera de la ventana tras un ingreso no guardado

**Resultado:** Aprobado (73 ms)

**Trazabilidad:** HU-05 / AC-09

**Tipo:** Negativo

**Técnica:** BVA

**Precondiciones:** Reserva de las 10:00 con QR Q1 sin usar; tablet con conexión

**Pasos:** 1. Escanear Q1 a las 09:58. 2. Cerrar la app sin guardar el ingreso. 3. Reescanear Q1 a las 10:11.

**Datos de Entrada:** Q1

**Resultado Esperado:** El reescaneo da HTTP 422 "QR fuera del horario de atención" y no se crea atención

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
