# TC-165: Mostrar cada cambio de estado en la app en 5 s o menos

**Resultado:** Aprobado (674 ms)

**Trazabilidad:** HU-03 / AC-07

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** App del cliente abierta con conexión; atención AT-500 "En espera"; entorno de carga

**Pasos:** 1. Guardar "En lavado" desde la tablet. 2. Medir desde la confirmación del servidor hasta que la app lo muestra. 3. Repetir 1000 veces.

**Datos de Entrada:** 1000 cambios de estado

**Resultado Esperado:** La app muestra el estado sin recargar; p99 menor o igual a 5 s

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
