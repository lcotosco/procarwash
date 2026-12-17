# TC-132: Reintentar el SMS hasta 2 veces si el proveedor falla

**Resultado:** Aprobado (98 ms)

**Trazabilidad:** HU-03 / AC-06

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Push no permitido; proveedor de SMS con fallo

**Pasos:** 1. Pasar la atención a "Listo para recoger".

**Datos de Entrada:** Proveedor de SMS que falla 2 veces y acepta la 3.ª

**Resultado Esperado:** 1 SMS entregado tras 2 reintentos; el cliente recibe un solo aviso

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
