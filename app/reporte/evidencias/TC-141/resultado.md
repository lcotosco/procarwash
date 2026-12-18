# TC-141: Vencer la clave temporal a las 48 horas

**Resultado:** Aprobado (119 ms)

**Trazabilidad:** HU-08 / AC-09

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Trabajador con clave temporal sin usar; reloj controlado

**Pasos:** 1. Iniciar sesión a las 48 h 00 min. 2. Iniciar sesión pasadas 48 h 01 min.

**Datos de Entrada:** Clave temporal vigente

**Resultado Esperado:** Paso 1: HTTP 200 con cambio obligatorio. Paso 2: HTTP 401 y el administrador debe restablecerla

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
