# TC-167: Dejar el aviso en AVISO_NO_ENTREGADO si fallan los 3 envíos de SMS

**Resultado:** Aprobado (90 ms)

**Trazabilidad:** HU-03 / AC-08

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Permiso push denegado; proveedor de SMS simulado con error; AT-501 "En secado" de Ana Pérez

**Pasos:** 1. Guardar "Listo para recoger". 2. Esperar los 2 reintentos del SMS. 3. Consultar la app del cliente.

**Datos de Entrada:** AT-501; celular 987654321

**Resultado Esperado:** Hay 3 envíos de SMS fallidos; el aviso queda en AVISO_NO_ENTREGADO; la atención sigue en "Listo para recoger" y la app la muestra con su hora de actualización

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
