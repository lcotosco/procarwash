# TC-033: Impedir consultar reservas de otro cliente

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 47)
- **Tiempo de ejecución:** 86 ms
- **Trazabilidad:** HU-02 / AC-08
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Clientes A y B; B tiene la reserva R-200

**Pasos:** 1. Con la sesión de A pedir la reserva de B.

**Datos:** GET de la reserva R-200

**Resultado esperado:** HTTP 403 o 404; sin datos de B

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 404

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
