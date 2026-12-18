# TC-205: Bloquear el ingreso de recepcionista, cajero y administrador desde una tablet no reconocida

**Resultado:** Aprobado (78 ms)

**Trazabilidad:** HU-08 / AC-16

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Recepcionista, cajero y administrador activos con clave vigente; el equipo T-99 no está registrado; tablet TAB-01 registrada

**Pasos:** 1. Iniciar sesión como recepcionista desde T-99. 2. Repetir como cajero. 3. Repetir como administrador. 4. Iniciar sesión como administrador desde TAB-01.

**Datos de Entrada:** Recepcionista DNI 40112277; cajero DNI 40112288; administrador DNI 40112299; equipos T-99 y TAB-01

**Resultado Esperado:** Pasos 1 a 3: HTTP 403 y no se crea sesión; paso 4: HTTP 200

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
