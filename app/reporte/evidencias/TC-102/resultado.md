# TC-102: No exponer contraseñas en texto plano

**Resultado:** Aprobado (65 ms)

**Trazabilidad:** HU-01 / AC-01

**Tipo:** Negativo

**Técnica:** EP

**Precondiciones:** Acceso de QA a la base de datos y a los logs del entorno de pruebas

**Pasos:** 1. Registrar un cliente e iniciar sesión. 2. Revisar la respuesta de la API, la base de datos y los logs.

**Datos de Entrada:** DNI 45678912; clave Lava@202

**Resultado Esperado:** La clave se guarda con hash; "Lava@202" no aparece en respuestas, base de datos ni logs

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
