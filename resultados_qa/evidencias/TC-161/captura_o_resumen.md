# TC-161: Revertir "No asistió" y permitir escanear 10 minutos

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 118)
- **Tiempo de ejecución:** 103 ms
- **Trazabilidad:** HU-02 / AC-13
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Reservas R-300 (Ana Pérez) y R-301 (DNI 71234567) de las 2026-12-15 10:00 en "No asistió" sin escaneo; administrador y recepcionista autenticados

**Pasos:** 1. El administrador revierte ambas a las 10:12. 2. La recepcionista escanea el QR de R-300 a las 10:22. 3. La recepcionista escanea el QR de R-301 a las 10:23. 4. Guardar la placa de R-300.

**Datos:** Reversión 10:12; escaneos 10:22 y 10:23; placa ABC-123

**Resultado esperado:** Ambas reversiones dan HTTP 200; R-300: el escaneo da HTTP 200 y, al guardar la placa, la atención queda "En espera"; R-301: HTTP 422 "QR fuera del horario de atención" (borde inclusivo)

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201, 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
