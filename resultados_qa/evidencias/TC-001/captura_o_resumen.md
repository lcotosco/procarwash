# TC-001: Registrar un cliente nuevo con DNI

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 44)
- **Tiempo de ejecución:** 1521 ms
- **Trazabilidad:** HU-01 / AC-01
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** DNI 45678912 y correo ana.perez@dominio.com sin registrar

**Pasos:** 1. Abrir "Crear cuenta". 2. Completar el formulario. 3. Presionar "Registrar".

**Datos:** DNI 45678912; Ana; Pérez Soto; celular 987654321; ana.perez@dominio.com; clave ***

**Resultado esperado:** HTTP 201; mensaje "Registro exitoso"; 1 cuenta creada

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); 2 captura(s)

## Archivos

![01-p1-registro-exitoso.png](01-p1-registro-exitoso.png)

![02-p1-final.png](02-p1-final.png)

- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
