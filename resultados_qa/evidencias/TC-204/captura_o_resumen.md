# TC-204: Permitir el inicio de sesión de un cliente desde un dispositivo no reconocido

- **Estado:** PASSED
- **Prioridad RBT:** P1 (orden 31)
- **Tiempo de ejecución:** 51 ms
- **Trazabilidad:** HU-01 / AC-07
- **Tipo / técnica:** Positivo / EP

**Precondiciones:** Cliente DNI 45678912 con clave ***; el celular y el navegador de PC no están registrados como tablets del carwash

**Pasos:** 1. Iniciar sesión desde el celular personal. 2. Cerrar sesión e iniciar desde el navegador de una PC.

**Datos:** DNI 45678912; clave ***

**Resultado esperado:** Ambos ingresos dan HTTP 200 y se crea la sesión; no hay HTTP 403 (la restricción de tablets excluye a los clientes)

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
