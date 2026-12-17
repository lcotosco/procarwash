# TC-200: Crear un solo usuario ante doble toque en "Registrar"

**Resultado:** Aprobado (2052 ms)

**Trazabilidad:** HU-08 / AC-01

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** DNI 40113344 sin registrar; administrador autenticado

**Pasos:** 1. Completar el alta. 2. Presionar "Registrar" 2 veces seguidas.

**Datos de Entrada:** idempotency_key K-8001; DNI 40113344; rol Recepcionista; correo recep2@dominio.com

**Resultado Esperado:** El botón queda disabled; existe 1 usuario y se envía 1 correo; ambas peticiones devuelven la respuesta original

## Evidencias

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
