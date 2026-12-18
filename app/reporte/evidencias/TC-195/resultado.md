# TC-195: Rechazar la corrección de una atención "Cerrado" o hacia un estado posterior

**Resultado:** Aprobado (159 ms)

**Trazabilidad:** HU-08 / AC-15

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** AT-802 en "Cerrado" y AT-803 en "En lavado"; administrador autenticado

**Pasos:** 1. Corregir AT-802 a "En secado". 2. Corregir AT-803 a "Listo para recoger".

**Datos de Entrada:** AT-802; AT-803; motivo "Prueba"

**Resultado Esperado:** HTTP 409 en ambos; los estados no cambian y no se registra ninguna corrección

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
