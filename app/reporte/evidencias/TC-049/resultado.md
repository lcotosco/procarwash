# TC-049: Denegar recepción a cajero y lavador

**Resultado:** Aprobado (1389 ms)

**Trazabilidad:** HU-05 / AC-01

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Usuarios cajero y lavador activos; tablet reconocida

**Pasos:** 1. Iniciar sesión. 2. Abrir o invocar recepción.

**Datos de Entrada:** Rol Cajero; rol Lavador

**Resultado Esperado:** Opción no visible; API HTTP 403

## Evidencias

![01-p1-final.png](01-p1-final.png)

![02-p2-final.png](02-p2-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
