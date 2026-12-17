# TC-194: Notificar de nuevo al volver a "Listo para recoger" tras una corrección

**Resultado:** Aprobado (136 ms)

**Trazabilidad:** HU-08 / AC-15

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** AT-801 en "Listo para recoger" con el aviso ya enviado; administrador y lavador asignado autenticados

**Pasos:** 1. El administrador corrige AT-801 a "En secado". 2. El lavador guarda "Listo para recoger".

**Datos de Entrada:** AT-801; motivo "Marcado antes de tiempo"

**Resultado Esperado:** El cliente recibe 1 aviso de corrección y un 2.º aviso de "Listo para recoger" (2 avisos de finalización en total)

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
