# TC-063: Calcular las 6 tarifas

**Resultado:** Aprobado (3324 ms)

**Trazabilidad:** HU-06 / AC-01

**Tipo:** Positivo

**Técnica:** Tabla de Decisión

**Precondiciones:** 6 atenciones "Listo para recoger", una por combinación

**Pasos:** 1. Abrir cada atención en caja.

**Datos de Entrada:** Sedán, SUV, Camioneta x Básico, Completo

**Resultado Esperado:** 15.00, 20.00, 25.00, 30.00, 40.00 y 50.00; sin campo de cupón

## Evidencias

![01-p1-s-15-00.png](01-p1-s-15-00.png)

![02-p1-s-20-00.png](02-p1-s-20-00.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
