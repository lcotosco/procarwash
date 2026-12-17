# TC-199: Crear los 2 primeros administradores y la primera tablet en la carga inicial

**Resultado:** Aprobado (28 ms)

**Trazabilidad:** HU-08 / AC-16

**Tipo:** Positivo

**Técnica:** Flujo E2E

**Precondiciones:** Base de datos vacía

**Pasos:** 1. Ejecutar la carga inicial. 2. Consultar los administradores y las tablets. 3. Ejecutar la carga inicial otra vez.

**Datos de Entrada:** Carga inicial

**Resultado Esperado:** Existen 2 administradores "Activo" con clave temporal de cambio obligatorio y 1 tablet reconocida; la 2.ª ejecución no duplica nada

## Evidencias

Sin archivos: el caso no usa la API, la base ni la interfaz.
