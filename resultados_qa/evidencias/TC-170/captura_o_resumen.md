# TC-170: Quitar la marca cuando el cajero confirma que avisó al cliente

- **Estado:** PASSED
- **Prioridad RBT:** P3 (orden 193)
- **Tiempo de ejecución:** 722 ms
- **Trazabilidad:** HU-03 / AC-08
- **Tipo / técnica:** Positivo / EP

**Precondiciones:** AT-501 con AVISO_NO_ENTREGADO y la marca "⚠ Cliente sin notificar"; cajero autenticado

**Pasos:** 1. Confirmar que avisó al cliente en persona.

**Datos:** AT-501

**Resultado esperado:** La marca desaparece; la atención sigue en "Listo para recoger" y el cobro en "Pendiente"

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 200, 201; 1 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
