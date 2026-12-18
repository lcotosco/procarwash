# TC-035: Reflejar cada estado en la app del cliente

**Resultado:** Aprobado (2413 ms)

**Trazabilidad:** HU-03 / AC-01

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Cliente con atención "En espera" y la pantalla abierta

**Pasos:** 1. Avanzar en la tablet por cada estado. 2. Cobrar en caja. 3. Observar la app.

**Datos de Entrada:** En lavado, En secado, Listo para recoger, Cerrado

**Resultado Esperado:** Cada estado aparece sin recargar en 5 s o menos desde que se guarda; no se muestran estados técnicos

## Evidencias

![01-p1-en-espera.png](01-p1-en-espera.png)

![02-p1-en-lavado.png](02-p1-en-lavado.png)

![03-p1-en-secado.png](03-p1-en-secado.png)

![04-p1-listo-para-recoger.png](04-p1-listo-para-recoger.png)

![05-p1-cerrado.png](05-p1-cerrado.png)

![06-p1-final.png](06-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
