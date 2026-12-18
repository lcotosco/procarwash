# TC-051: Aceptar escaneo en los bordes de la ventana

**Resultado:** Aprobado (112 ms)

**Trazabilidad:** HU-05 / AC-02

**Tipo:** Límite

**Técnica:** BVA

**Precondiciones:** Dos reservas de las 10:00 sin escanear

**Pasos:** 1. Escanear una a las 09:45 y otra a las 10:10.

**Datos de Entrada:** 09:45; 10:10

**Resultado Esperado:** HTTP 200 en ambas

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
