# TC-207: Devolver la respuesta original si el registro se procesó y la respuesta se perdió

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 126)
- **Tiempo de ejecución:** 64 ms
- **Trazabilidad:** HU-01 / AC-06
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** DNI 45678912 sin registrar; el servicio confirma el registro pero la respuesta no llega al cliente

**Pasos:** 1. Completar el formulario y presionar "Registrar". 2. Esperar el error por tiempo de espera. 3. Reintentar con la misma clave.

**Datos:** idempotency_key K-9002; DNI 45678912; Ana; Pérez Soto; celular 987654321; ana.perez@dominio.com; clave ***

**Resultado esperado:** El 1.er intento muestra "Error al registrar, vuelva a intentarlo"; el reintento devuelve la respuesta original HTTP 201 "Registro exitoso" (no HTTP 409 "Usuario se encuentra registrado"); existe 1 sola cuenta

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201, 409

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
