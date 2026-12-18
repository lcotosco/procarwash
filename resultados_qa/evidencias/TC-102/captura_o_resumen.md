# TC-102: No exponer contraseñas en texto plano

- **Estado:** PASSED
- **Prioridad RBT:** P2 (orden 132)
- **Tiempo de ejecución:** 65 ms
- **Trazabilidad:** HU-01 / AC-01
- **Tipo / técnica:** Negativo / EP

**Precondiciones:** Acceso de QA a la base de datos y a los logs del entorno de pruebas

**Pasos:** 1. Registrar un cliente e iniciar sesión. 2. Revisar la respuesta de la API, la base de datos y los logs.

**Datos:** DNI 45678912; clave ***

**Resultado esperado:** La clave se guarda con hash; "***" no aparece en respuestas, base de datos ni logs

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); HTTP observados: 201

## Archivos

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
