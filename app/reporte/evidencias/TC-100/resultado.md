# TC-100: Completar el flujo de la reserva al reporte

**Resultado:** Aprobado (4630 ms)

**Trazabilidad:** HU-06 / AC-04

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Cliente, recepcionista, lavador, cajero y administrador activos; sin otros pagos el 2026-12-15

**Pasos:** 1. Reservar. 2. Escanear a las 09:55 y registrar el ingreso. 3. Avanzar los estados. 4. Cobrar. 5. Generar el reporte.

**Datos de Entrada:** SUV; Completo; Juan Quispe; ABC-123; recibido 50.00

**Resultado Esperado:** Atención "Cerrado"; vuelto 10.00; 1 boleta; reporte con ventas 40.00 y comisión de Juan 4.80

## Evidencias

![01-p2-en-espera.png](01-p2-en-espera.png)

![02-p3-en-lavado.png](02-p3-en-lavado.png)

![03-p3-en-secado.png](03-p3-en-secado.png)

![04-p3-listo-para-recoger.png](04-p3-listo-para-recoger.png)

![05-p4-boleta.png](05-p4-boleta.png)

![06-p1-cerrado.png](06-p1-cerrado.png)

![07-p5-total-en-efectivo-s-40-00.png](07-p5-total-en-efectivo-s-40-00.png)

![08-p5-comisiones-s-4-80.png](08-p5-comisiones-s-4-80.png)

![09-p1-final.png](09-p1-final.png)

![10-p2-final.png](10-p2-final.png)

![11-p3-final.png](11-p3-final.png)

![12-p4-final.png](12-p4-final.png)

![13-p5-final.png](13-p5-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
