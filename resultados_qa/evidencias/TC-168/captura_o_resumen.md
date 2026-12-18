# TC-168: Marcar en caja "⚠ Cliente sin notificar"

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 152)
- **Tiempo de ejecución:** 600 ms
- **Trazabilidad:** HU-03 / AC-08
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** AT-501 con AVISO_NO_ENTREGADO y AT-502 con aviso entregado, ambas en "Listo para recoger"; cajero autenticado

**Pasos:** 1. Abrir la lista de cobros en la tablet de caja.

**Datos:** AT-501 (placa ABC-123); AT-502 (placa XYZ-789)

**Resultado esperado:** AT-501 muestra "⚠ Cliente sin notificar" y AT-502 no la muestra

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 1 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
