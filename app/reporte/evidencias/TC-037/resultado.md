# TC-037: Enviar SMS si el push no está permitido

**Resultado:** Aprobado (76 ms)

**Trazabilidad:** HU-03 / AC-03

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Permiso push denegado; celular 987654321

**Pasos:** 1. Guardar "Listo para recoger".

**Datos de Entrada:** Celular 987654321

**Resultado Esperado:** No hay push; llega 1 SMS

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
