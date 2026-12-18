# TC-113: Aceptar el enlace a los 15 minutos exactos

**Resultado:** Aprobado (59 ms)

**Trazabilidad:** HU-01 / AC-09

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Enlace sin usar; reloj del servidor fijo en 15:00 exactos desde la emisión mientras se abre y se guarda

**Pasos:** 1. Abrir el enlace. 2. Guardar clave nueva.

**Datos de Entrada:** Nueva clave Auto#29

**Resultado Esperado:** HTTP 200; la contraseña se actualiza

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
