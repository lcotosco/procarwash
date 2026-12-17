# TC-033: Impedir consultar reservas de otro cliente

**Resultado:** Aprobado (119 ms)

**Trazabilidad:** HU-02 / AC-08

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Clientes A y B; B tiene la reserva R-200

**Pasos:** 1. Con la sesión de A pedir la reserva de B.

**Datos de Entrada:** GET de la reserva R-200

**Resultado Esperado:** HTTP 403 o 404; sin datos de B

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
