# TC-191: Rechazar como trabajador el documento de un cliente

**Resultado:** Aprobado (60 ms)

**Trazabilidad:** HU-08 / AC-13

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Cliente Ana Pérez (DNI 45678912) registrado; administrador autenticado

**Pasos:** 1. Registrar un trabajador con ese DNI y rol Cajero.

**Datos de Entrada:** DNI 45678912; Rosa; Díaz Vega; rosa.diaz@dominio.com; rol Cajero

**Resultado Esperado:** HTTP 409; "Usuario se encuentra registrado"; no se crea el usuario ni se envía correo; la cuenta del cliente no cambia

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
