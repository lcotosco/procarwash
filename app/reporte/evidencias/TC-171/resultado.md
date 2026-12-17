# TC-171: Medir el SLA del push solo con la tablet sincronizada

**Resultado:** Aprobado (140 ms)

**Trazabilidad:** HU-03 / AC-09

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Tablet del lavador sin red; push permitido; atención AT-503 "En secado"

**Pasos:** 1. Guardar "Listo para recoger" sin red. 2. Restablecer la red a las 10:40:00. 3. Medir el push.

**Datos de Entrada:** AT-503

**Resultado Esperado:** No se envía ningún aviso antes de sincronizar; el servidor confirma el cambio a las 10:40:00 y el proveedor acepta el push en 5 s o menos desde esa confirmación

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
