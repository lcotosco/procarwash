# TC-001: Registrar un cliente nuevo con DNI

**Resultado:** Aprobado (1626 ms)

**Trazabilidad:** HU-01 / AC-01

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** DNI 45678912 y correo ana.perez@dominio.com sin registrar

**Pasos:** 1. Abrir "Crear cuenta". 2. Completar el formulario. 3. Presionar "Registrar".

**Datos de Entrada:** DNI 45678912; Ana; Pérez Soto; celular 987654321; ana.perez@dominio.com; clave Lava@202

**Resultado Esperado:** HTTP 201; mensaje "Registro exitoso"; 1 cuenta creada

## Evidencias

![01-p1-registro-exitoso.png](01-p1-registro-exitoso.png)

![02-p1-final.png](02-p1-final.png)

- [base-de-datos.md](base-de-datos.md)
