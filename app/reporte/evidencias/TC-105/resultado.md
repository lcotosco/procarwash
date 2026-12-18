# TC-105: Enviar SMS si el push no responde

**Resultado:** Aprobado (110 ms)

**Trazabilidad:** HU-03 / AC-03

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Push permitido; proveedor simulado sin respuesta

**Pasos:** 1. Guardar "Listo para recoger". 2. Medir el envío del SMS.

**Datos de Entrada:** Espera de 30 s

**Resultado Esperado:** 1 SMS entre 30 y 35 s desde el guardado, sin respuesta del push

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
