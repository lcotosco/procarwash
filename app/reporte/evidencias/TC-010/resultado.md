# TC-010: Crear una sola cuenta ante doble toque

**Resultado:** Aprobado (586 ms)

**Trazabilidad:** HU-01 / AC-06

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** DNI 45678912 sin registrar

**Pasos:** 1. Completar el formulario. 2. Presionar "Registrar" 2 veces en menos de 1 s.

**Datos de Entrada:** Misma idempotency_key; DNI 45678912

**Resultado Esperado:** 1 sola cuenta; ambas peticiones devuelven el resultado de la primera

## Evidencias

![01-p1-final.png](01-p1-final.png)

- [base-de-datos.md](base-de-datos.md)
