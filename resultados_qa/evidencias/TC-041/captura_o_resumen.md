# TC-041: Mostrar solo las atenciones asignadas

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 157)
- **Tiempo de ejecución:** 1676 ms
- **Trazabilidad:** HU-04 / AC-01
- **Tipo / técnica:** Positivo / EP

**Precondiciones:** Lavador Juan Quispe con 1 atención (SUV, Completo); Luis Rojas con otra (Sedán, Básico); tablet reconocida

**Pasos:** 1. Iniciar sesión como Juan Quispe. 2. Abrir atenciones.

**Datos:** Usuario 40112233

**Resultado esperado:** Ve 1 atención con "SUV" y "Completo"; no ve la de Luis Rojas

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 2 captura(s)

## Archivos

![01-p1-suv-completo.png](01-p1-suv-completo.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
