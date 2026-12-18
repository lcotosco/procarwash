# TC-141: Vencer la clave temporal a las 48 horas

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 97)
- **Tiempo de ejecución:** 119 ms
- **Trazabilidad:** HU-08 / AC-09
- **Tipo / técnica:** Límite / BVA

**Precondiciones:** Trabajador con clave temporal sin usar; reloj controlado

**Pasos:** 1. Iniciar sesión a las 48 h 00 min. 2. Iniciar sesión pasadas 48 h 01 min.

**Datos:** Clave temporal vigente

**Resultado esperado:** Paso 1: HTTP 200 con cambio obligatorio. Paso 2: HTTP 401 y el administrador debe restablecerla

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
