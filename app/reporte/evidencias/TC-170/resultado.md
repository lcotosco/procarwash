# TC-170: Quitar la marca cuando el cajero confirma que avisó al cliente

**Resultado:** Aprobado (734 ms)

**Trazabilidad:** HU-03 / AC-08

**Tipo:** Positivo

**Técnica:** EP

**Precondiciones:** AT-501 con AVISO_NO_ENTREGADO y la marca "⚠ Cliente sin notificar"; cajero autenticado

**Pasos:** 1. Confirmar que avisó al cliente en persona.

**Datos de Entrada:** AT-501

**Resultado Esperado:** La marca desaparece; la atención sigue en "Listo para recoger" y el cobro en "Pendiente"

## Evidencias

![01-p1-final.png](01-p1-final.png)

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
