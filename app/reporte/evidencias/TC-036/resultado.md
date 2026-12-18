# TC-036: Entregar push dentro del SLA

**Resultado:** Aprobado (1072 ms)

**Trazabilidad:** HU-03 / AC-02

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Push permitido; red estable; entorno de carga

**Pasos:** 1. Generar 1000 cambios a "Listo para recoger". 2. Medir del guardado a la aceptación del proveedor.

**Datos de Entrada:** 1000 atenciones

**Resultado Esperado:** p99 menor o igual a 5 s

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
