# TC-047: Aplicar una vez el doble toque en Guardar

**Resultado:** Aprobado (971 ms)

**Trazabilidad:** HU-04 / AC-03

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Atención "En espera"

**Pasos:** 1. Presionar "Guardar" 2 veces seguidas.

**Datos de Entrada:** Misma idempotency_key; En lavado

**Resultado Esperado:** 1 solo cambio registrado

## Evidencias

![01-p1-se-guardo-correctamente.png](01-p1-se-guardo-correctamente.png)

![02-p1-en-lavado.png](02-p1-en-lavado.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
