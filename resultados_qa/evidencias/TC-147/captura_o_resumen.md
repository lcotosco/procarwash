# TC-147: Mantener el bloqueo aunque la clave sea correcta

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 65)
- **Tiempo de ejecución:** 50 ms
- **Trazabilidad:** HU-01 / AC-12
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Cuenta de Ana Pérez bloqueada hace 10 minutos

**Pasos:** 1. Iniciar sesión con la clave correcta.

**Datos:** DNI 45678912; clave ***

**Resultado esperado:** HTTP 423; "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"; no se crea sesión

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde)

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
- [mensajes.log](mensajes.log)
