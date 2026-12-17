# TC-032: Impedir el escaneo sin conexión

**Resultado:** Aprobado (1892 ms)

**Trazabilidad:** HU-05 / AC-07

**Tipo:** Negativo

**Técnica:** Flujo E2E

**Precondiciones:** Reserva 10:00; tablet sin red

**Pasos:** 1. Intentar escanear a las 10:05. 2. Restablecer red. 3. Escanear a las 10:08. 4. Guardar la placa.

**Datos de Entrada:** Escaneos 10:05 (sin red) y 10:08 (con red); placa ABC-123

**Resultado Esperado:** Sin red se muestra "No se encuentra conectado a una red" y no se encola ninguna atención; a las 10:08 el escaneo se acepta (HTTP 200) y al guardar la placa la atención queda "En espera"

## Evidencias

![01-p1-no-se-encuentra-conectado-a-una-red.png](01-p1-no-se-encuentra-conectado-a-una-red.png)

![02-p1-en-espera.png](02-p1-en-espera.png)

![03-p1-final.png](03-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
