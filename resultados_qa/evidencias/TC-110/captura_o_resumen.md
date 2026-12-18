# TC-110: Consultar las reservas propias

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 184)
- **Tiempo de ejecución:** 871 ms
- **Trazabilidad:** HU-02 / AC-08
- **Tipo / técnica:** Positivo / EP

**Precondiciones:** Cliente A con 2 reservas; cliente B con 1

**Pasos:** 1. Iniciar sesión como A. 2. Abrir sus reservas.

**Datos:** Cliente A

**Resultado esperado:** Ve solo sus 2 reservas con fecha, hora, vehículo, paquete, lavador y QR

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 1 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
