# TC-180: Numerar las boletas de forma correlativa sin repetir

**Resultado:** Aprobado (186 ms)

**Trazabilidad:** HU-06 / AC-09

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** AT-703 Sedán Básico y AT-704 Sedán Completo "Listo para recoger"; 2 tablets de caja

**Pasos:** 1. Cobrar AT-703 en la caja 1 y AT-704 en la caja 2 a la vez.

**Datos de Entrada:** Recibido 15.00 y 30.00

**Resultado Esperado:** Se emiten 2 boletas con números consecutivos distintos (N y N+1), sin repetidos

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
