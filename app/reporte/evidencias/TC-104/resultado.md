# TC-104: No enviar SMS si el push se entrega

**Resultado:** Aprobado (67 ms)

**Trazabilidad:** HU-03 / AC-03

**Tipo:** Positivo

**Técnica:** Tabla de Decisión

**Precondiciones:** Push permitido; proveedor operativo; atención "En secado"

**Pasos:** 1. Guardar "Listo para recoger". 2. Esperar 60 s.

**Datos de Entrada:** Celular 987654321

**Resultado Esperado:** 1 push de finalización y 0 SMS

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
