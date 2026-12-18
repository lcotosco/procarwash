# TC-155: Limitar la franja a los lavadores activos libres

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 42)
- **Tiempo de ejecución:** 72 ms
- **Trazabilidad:** HU-02 / AC-10
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Solo 2 lavadores activos libres (Juan Quispe y Luis Rojas) el 2026-12-15 10:00; franja con 0 reservas; reloj 2026-12-14 08:00

**Pasos:** 1. Reservar con Juan Quispe. 2. Reservar con Luis Rojas con otro cliente. 3. Intentar una 3.ª reserva con un 3.er cliente.

**Datos:** Sedán; Básico; clientes DNI 45678912, 71234567 y 71234568

**Resultado esperado:** Las 2 primeras HTTP 201; la 3.ª HTTP 409 NO_WASHER_AVAILABLE y sin QR; la franja queda con 2 reservas

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
