# TC-046: No persistir un estado sin Guardar

**Resultado:** Aprobado (1163 ms)

**Trazabilidad:** HU-04 / AC-03

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Atención "En espera"

**Pasos:** 1. Seleccionar "En lavado". 2. Salir sin guardar. 3. Reabrir.

**Datos de Entrada:** En lavado sin guardar

**Resultado Esperado:** Sigue "En espera"

## Evidencias

![01-p1-en-espera.png](01-p1-en-espera.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
