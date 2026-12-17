# TC-106: Crear una sola atención ante doble Guardar sin conexión

**Resultado:** Aprobado (2066 ms)

**Trazabilidad:** HU-05 / AC-07

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** QR escaneado con conexión; luego la tablet pierde la red

**Pasos:** 1. Presionar "Guardar" 2 veces. 2. Restablecer red.

**Datos de Entrada:** ABC-123; 1 JPEG de 2 MB

**Resultado Esperado:** 1 sola atención en el servidor con su foto

## Evidencias

![01-p1-1-cambio-s.png](01-p1-1-cambio-s.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
