# TC-147: Mantener el bloqueo aunque la clave sea correcta

**Resultado:** Aprobado (52 ms)

**Trazabilidad:** HU-01 / AC-12

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Cuenta de Ana Pérez bloqueada hace 10 minutos

**Pasos:** 1. Iniciar sesión con la clave correcta.

**Datos de Entrada:** DNI 45678912; clave Lava@202

**Resultado Esperado:** HTTP 423; "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"; no se crea sesión

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
