# TC-201: Generar la clave temporal de 8 caracteres alfanuméricos

**Resultado:** Aprobado (357 ms)

**Trazabilidad:** HU-08 / AC-09

**Tipo:** Positivo

**Técnica:** EP

**Precondiciones:** DNI 40113360 a 40113379 sin registrar; administrador autenticado

**Pasos:** 1. Dar de alta 20 cajeros, uno por DNI. 2. Leer la clave temporal de cada correo.

**Datos de Entrada:** DNI 40113360 a 40113379; rol Cajero

**Resultado Esperado:** Cada clave tiene 8 caracteres, solo letras y números; las 20 claves son distintas

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
