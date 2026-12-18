# TC-085: Denegar la gestión de usuarios a otros roles

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 60)
- **Tiempo de ejecución:** 1677 ms
- **Trazabilidad:** HU-08 / AC-03
- **Tipo / técnica:** Negativo / Tabla de Decisión

**Precondiciones:** Usuarios cajero, lavador y recepcionista; un trabajador activo y uno inactivo como destino

**Pasos:** 1. Con cada rol, buscar "Usuarios". 2. Invocar por API alta, baja, reactivación y restablecimiento de clave.

**Datos:** Alta DNI 40112255; baja y restablecimiento del activo; reactivación del inactivo

**Resultado esperado:** Opción oculta; HTTP 403 en las 4 operaciones; ningún usuario cambia

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 403; 3 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

![02-p2-final.png](02-p2-final.png)

![03-p3-final.png](03-p3-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
