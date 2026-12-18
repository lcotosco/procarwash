# TC-063: Calcular las 6 tarifas

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 53)
- **Tiempo de ejecución:** 3324 ms
- **Trazabilidad:** HU-06 / AC-01
- **Tipo / técnica:** Positivo / Tabla de Decisión

**Precondiciones:** 6 atenciones "Listo para recoger", una por combinación

**Pasos:** 1. Abrir cada atención en caja.

**Datos:** Sedán, SUV, Camioneta x Básico, Completo

**Resultado esperado:** 15.00, 20.00, 25.00, 30.00, 40.00 y 50.00; sin campo de cupón

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 2 captura(s)

## Archivos

![01-p1-s-15-00.png](01-p1-s-15-00.png)

![02-p1-s-20-00.png](02-p1-s-20-00.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
