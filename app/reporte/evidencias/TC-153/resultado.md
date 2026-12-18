# TC-153: Cumplir p95 menor o igual a 2 s en registro e inicio de sesión

**Resultado:** Aprobado (2815 ms)

**Trazabilidad:** HU-01 / AC-17

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Entorno de carga con 500 clientes; sin cuentas con los DNI de prueba

**Pasos:** 1. Ejecutar 100 registros. 2. Ejecutar 100 inicios de sesión. 3. Calcular el p95 de cada operación.

**Datos de Entrada:** 100 registros con DNI 50000001 a 50000100; 100 inicios de sesión

**Resultado Esperado:** p95 menor o igual a 2 s en ambas operaciones

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
