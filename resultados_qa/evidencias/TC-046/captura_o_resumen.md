# TC-046: No persistir un estado sin Guardar

- **Estado:** PASSED
- **Prioridad RBT:** P4 (orden 197)
- **Tiempo de ejecución:** 1179 ms
- **Trazabilidad:** HU-04 / AC-03
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Atención "En espera"

**Pasos:** 1. Seleccionar "En lavado". 2. Salir sin guardar. 3. Reabrir.

**Datos:** En lavado sin guardar

**Resultado esperado:** Sigue "En espera"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 2 captura(s)

## Archivos

![01-p1-en-espera.png](01-p1-en-espera.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
