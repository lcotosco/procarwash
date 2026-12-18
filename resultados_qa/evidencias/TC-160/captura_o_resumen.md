# TC-160: Excluir las reservas canceladas del máximo diario

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 151)
- **Tiempo de ejecución:** 74 ms
- **Trazabilidad:** HU-02 / AC-12
- **Tipo / técnica:** Positivo / EP

**Precondiciones:** Ana Pérez con 2 reservas el 2026-12-15 (10:00 y 11:00); franja 16:00 libre; reloj 2026-12-14 08:00

**Pasos:** 1. Cancelar la reserva de las 11:00. 2. Crear una reserva a las 16:00.

**Datos:** Sedán; Básico; 16:00; lavador Juan Quispe

**Resultado esperado:** La cancelación da HTTP 200 y la franja 11:00 recupera 1 cupo; la nueva reserva da HTTP 201; Ana queda con 2 reservas activas (10:00 y 16:00)

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
