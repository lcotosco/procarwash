# TC-081: Registrar un lavador

**Resultado:** Aprobado (1795 ms)

**Trazabilidad:** HU-08 / AC-01

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Administrador autenticado; DNI 40112233 sin registrar

**Pasos:** 1. Abrir "Usuarios". 2. Completar datos. 3. Elegir rol. 4. Presionar "Registrar".

**Datos de Entrada:** DNI 40112233; Juan Quispe; juan.quispe@dominio.com; rol Lavador

**Resultado Esperado:** HTTP 201; "Activo"; 1 correo con usuario 40112233 y clave de 8 caracteres

## Evidencias

![01-p1-juan-quispe.png](01-p1-juan-quispe.png)

![02-p1-final.png](02-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
