# TC-194: Notificar de nuevo al volver a "Listo para recoger" tras una corrección

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 124)
- **Tiempo de ejecución:** 125 ms
- **Trazabilidad:** HU-08 / AC-15
- **Tipo / técnica:** Positivo / Flujo E2E

**Precondiciones:** AT-801 en "Listo para recoger" con el aviso ya enviado; administrador y lavador asignado autenticados

**Pasos:** 1. El administrador corrige AT-801 a "En secado". 2. El lavador guarda "Listo para recoger".

**Datos:** AT-801; motivo "Marcado antes de tiempo"

**Resultado esperado:** El cliente recibe 1 aviso de corrección y un 2.º aviso de "Listo para recoger" (2 avisos de finalización en total)

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
