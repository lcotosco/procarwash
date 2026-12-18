# TC-049: Denegar recepción a cajero y lavador

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 158)
- **Tiempo de ejecución:** 1389 ms
- **Trazabilidad:** HU-05 / AC-01
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Usuarios cajero y lavador activos; tablet reconocida

**Pasos:** 1. Iniciar sesión. 2. Abrir o invocar recepción.

**Datos:** Rol Cajero; rol Lavador

**Resultado esperado:** Opción no visible; API HTTP 403

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 403; 2 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

![02-p2-final.png](02-p2-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
