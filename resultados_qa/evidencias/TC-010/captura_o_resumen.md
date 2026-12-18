# TC-010: Crear una sola cuenta ante doble toque

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 32)
- **Tiempo de ejecución:** 586 ms
- **Trazabilidad:** HU-01 / AC-06
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** DNI 45678912 sin registrar

**Pasos:** 1. Completar el formulario. 2. Presionar "Registrar" 2 veces en menos de 1 s.

**Datos:** Misma idempotency_key; DNI 45678912

**Resultado esperado:** 1 sola cuenta; ambas peticiones devuelven el resultado de la primera

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); 1 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
