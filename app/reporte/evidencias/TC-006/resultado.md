# TC-006: Rechazar contraseña sin letra, número o carácter especial

**Resultado:** Aprobado (39 ms)

**Trazabilidad:** HU-01 / AC-03

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Formulario "Crear cuenta" abierto

**Pasos:** 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración.

**Datos de Entrada:** [1] 1234@567 (sin letra); [2] Lava@abc (sin número); [3] Lava2026 (sin carácter especial)

**Resultado Esperado:** [1] a [3]: HTTP 422; "Contraseña no cumple formato"

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
