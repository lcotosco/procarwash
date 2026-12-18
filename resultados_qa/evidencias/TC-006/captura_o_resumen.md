# TC-006: Rechazar contraseña sin letra, número o carácter especial

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 156)
- **Tiempo de ejecución:** 39 ms
- **Trazabilidad:** HU-01 / AC-03
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Formulario "Crear cuenta" abierto

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos:** [1] 1234@567 (sin letra); [2] Lava@abc (sin número); [3] Lava2026 (sin carácter especial)

**Resultado esperado:** [1] a [3]: HTTP 422; "Contraseña no cumple formato"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 422

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
