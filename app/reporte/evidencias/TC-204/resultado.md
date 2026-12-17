# TC-204: Permitir el inicio de sesión de un cliente desde un dispositivo no reconocido

**Resultado:** Aprobado (35 ms)

**Trazabilidad:** HU-01 / AC-07

**Tipo:** Positivo

**Técnica:** EP

**Precondiciones:** Cliente DNI 45678912 con clave Lava@202; el celular y el navegador de PC no están registrados como tablets del carwash

**Pasos:** 1. Iniciar sesión desde el celular personal. 2. Cerrar sesión e iniciar desde el navegador de una PC.

**Datos de Entrada:** DNI 45678912; clave Lava@202

**Resultado Esperado:** Ambos ingresos dan HTTP 200 y se crea la sesión; no hay HTTP 403 (la restricción de tablets excluye a los clientes)

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
