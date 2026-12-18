# TC-150: Mostrar el error y no duplicar la cuenta si el servicio no responde

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 116)
- **Tiempo de ejecución:** 1620 ms
- **Trazabilidad:** HU-01 / AC-14
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** DNI 45678912 sin registrar; servicio de registro simulado sin respuesta

**Pasos:** 1. Completar el formulario y presionar "Registrar". 2. Restablecer el servicio. 3. Reintentar con la misma clave.

**Datos:** idempotency_key K-9001; DNI 45678912; Ana; Pérez Soto; celular 987654321; ana.perez@dominio.com; clave ***

**Resultado esperado:** El 1.er intento muestra "Error al registrar, vuelva a intentarlo"; el reintento da HTTP 201 "Registro exitoso" y existe 1 sola cuenta

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); 3 captura(s)

## Archivos

![01-p1-error-al-registrar-vuelva-a-intentarl.png](01-p1-error-al-registrar-vuelva-a-intentarl.png)

![02-p1-registro-exitoso.png](02-p1-registro-exitoso.png)

![03-p1-final.png](03-p1-final.png)

- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
