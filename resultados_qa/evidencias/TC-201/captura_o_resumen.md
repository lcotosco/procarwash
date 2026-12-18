# TC-201: Generar la clave temporal de 8 caracteres alfanuméricos

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 169)
- **Tiempo de ejecución:** 337 ms
- **Trazabilidad:** HU-08 / AC-09
- **Tipo / técnica:** Positivo / EP

**Precondiciones:** DNI 40113360 a 40113379 sin registrar; administrador autenticado

**Pasos:** 1. Dar de alta 20 cajeros, uno por DNI. 2. Leer la clave temporal de cada correo.

**Datos:** DNI 40113360 a 40113379; rol Cajero

**Resultado esperado:** Cada clave tiene 8 caracteres, solo letras y números; las 20 claves son distintas

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
