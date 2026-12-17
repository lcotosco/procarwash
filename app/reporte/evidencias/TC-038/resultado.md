# TC-038: Enviar SMS si falla el proveedor de push

**Resultado:** Aprobado (77 ms)

**Trazabilidad:** HU-03 / AC-03

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Push permitido; proveedor simulado con error

**Pasos:** 1. Guardar "Listo para recoger".

**Datos de Entrada:** Proveedor push responde HTTP 503

**Resultado Esperado:** Llega 1 SMS; espera máxima de 30 s

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
