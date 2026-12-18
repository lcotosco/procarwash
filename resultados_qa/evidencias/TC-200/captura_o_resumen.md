# TC-200: Crear un solo usuario ante doble toque en "Registrar"

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 154)
- **Tiempo de ejecución:** 2144 ms
- **Trazabilidad:** HU-08 / AC-01
- **Tipo / técnica:** Negativo / Flujo E2E

**Precondiciones:** DNI 40113344 sin registrar; administrador autenticado

**Pasos:** 1. Completar el alta. 2. Presionar "Registrar" 2 veces seguidas.

**Datos:** idempotency_key K-8001; DNI 40113344; rol Recepcionista; correo recep2@dominio.com

**Resultado esperado:** El botón queda disabled; existe 1 usuario y se envía 1 correo; ambas peticiones devuelven la respuesta original

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); 1 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
