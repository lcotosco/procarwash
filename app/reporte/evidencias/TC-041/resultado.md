# TC-041: Mostrar solo las atenciones asignadas

**Resultado:** Aprobado (1723 ms)

**Trazabilidad:** HU-04 / AC-01

**Tipo:** Positivo

**Técnica:** EP

**Precondiciones:** Lavador Juan Quispe con 1 atención (SUV, Completo); Luis Rojas con otra (Sedán, Básico); tablet reconocida

**Pasos:** 1. Iniciar sesión como Juan Quispe. 2. Abrir atenciones.

**Datos de Entrada:** Usuario 40112233

**Resultado Esperado:** Ve 1 atención con "SUV" y "Completo"; no ve la de Luis Rojas

## Evidencias

![01-p1-suv-completo.png](01-p1-suv-completo.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
