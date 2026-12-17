# TC-119: Rechazar contraseña fuera de política al recuperar

**Resultado:** Aprobado (63 ms)

**Trazabilidad:** HU-01 / AC-09

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Cliente DNI 45678912 con clave Lava@202; un enlace vigente sin usar por iteración

**Pasos:** 1. Ejecutar una iteración independiente por cada dato. 2. Registrar el veredicto de cada iteración. 3. Iniciar sesión con la clave anterior.

**Datos de Entrada:** [1] La@26 (5); [2] Lava@2026 (9); [3] Lava2026 (sin especial)

**Resultado Esperado:** [1] a [3]: HTTP 422 "Contraseña no cumple formato"; la clave anterior sigue vigente

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
