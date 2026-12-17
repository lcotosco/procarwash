# TC-131: Mostrar la última hora de actualización sin conexión

**Resultado:** Aprobado (5660 ms)

**Trazabilidad:** HU-03 / AC-05

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Cliente con atención "En lavado"; app sin conexión

**Pasos:** 1. Cortar la conexión de la app. 2. Abrir el seguimiento. 3. Restablecer la conexión.

**Datos de Entrada:** Atención "En lavado"

**Resultado Esperado:** Se muestra el último estado con su hora de actualización; al reconectar se resincroniza sin recargar

## Evidencias

![01-p1-en-lavado.png](01-p1-en-lavado.png)

![02-p1-actualizado-a-las.png](02-p1-actualizado-a-las.png)

![03-p1-sin-conexio-n-u-ltimo-estado-actualiz.png](03-p1-sin-conexio-n-u-ltimo-estado-actualiz.png)

![04-p1-en-lavado.png](04-p1-en-lavado.png)

![05-p1-final.png](05-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
