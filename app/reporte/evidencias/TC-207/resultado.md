# TC-207: Devolver la respuesta original si el registro se procesó y la respuesta se perdió

**Resultado:** Aprobado (64 ms)

**Trazabilidad:** HU-01 / AC-06

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** DNI 45678912 sin registrar; el servicio confirma el registro pero la respuesta no llega al cliente

**Pasos:** 1. Completar el formulario y presionar "Registrar". 2. Esperar el error por tiempo de espera. 3. Reintentar con la misma clave.

**Datos de Entrada:** idempotency_key K-9002; DNI 45678912; Ana; Pérez Soto; celular 987654321; ana.perez@dominio.com; clave Lava@202

**Resultado Esperado:** El 1.er intento muestra "Error al registrar, vuelva a intentarlo"; el reintento devuelve la respuesta original HTTP 201 "Registro exitoso" (no HTTP 409 "Usuario se encuentra registrado"); existe 1 sola cuenta

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
