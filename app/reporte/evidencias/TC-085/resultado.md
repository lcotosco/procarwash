# TC-085: Denegar la gestión de usuarios a otros roles

**Resultado:** Aprobado (1677 ms)

**Trazabilidad:** HU-08 / AC-03

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Usuarios cajero, lavador y recepcionista; un trabajador activo y uno inactivo como destino

**Pasos:** 1. Con cada rol, buscar "Usuarios". 2. Invocar por API alta, baja, reactivación y restablecimiento de clave.

**Datos de Entrada:** Alta DNI 40112255; baja y restablecimiento del activo; reactivación del inactivo

**Resultado Esperado:** Opción oculta; HTTP 403 en las 4 operaciones; ningún usuario cambia

## Evidencias

![01-p1-final.png](01-p1-final.png)

![02-p2-final.png](02-p2-final.png)

![03-p3-final.png](03-p3-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
