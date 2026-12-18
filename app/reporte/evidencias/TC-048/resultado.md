# TC-048: Sincronizar estados guardados sin conexión

**Resultado:** Aprobado (2757 ms)

**Trazabilidad:** HU-04 / AC-04

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Atención "En espera"; tablet sin red

**Pasos:** 1. Guardar "En lavado" y luego "En secado". 2. Cerrar y reabrir la app. 3. Restablecer red.

**Datos de Entrada:** 2 cambios en cola

**Resultado Esperado:** Se aplican en orden; el servidor queda en "En secado"; ninguno se pierde

## Evidencias

![01-p1-en-espera.png](01-p1-en-espera.png)

![02-p1-en-lavado.png](02-p1-en-lavado.png)

![03-p1-en-secado.png](03-p1-en-secado.png)

![04-p1-2-cambio-s.png](04-p1-2-cambio-s.png)

![05-p1-en-secado.png](05-p1-en-secado.png)

![06-p1-final.png](06-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
