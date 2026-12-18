# TC-120: No duplicar el aviso si el push responde tarde

**Resultado:** Aprobado (117 ms)

**Trazabilidad:** HU-03 / AC-03

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Push permitido; proveedor simulado que responde con éxito a los 35 s; atención "En secado"

**Pasos:** 1. Guardar "Listo para recoger". 2. Esperar 60 s. 3. Contar los avisos recibidos.

**Datos de Entrada:** Respuesta del push a los 35 s

**Resultado Esperado:** El cliente recibe un solo aviso, el SMS; el push tardío no se entrega

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
