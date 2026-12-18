# TC-152: Mostrar junto al campo los requisitos de la contraseña y los cumplidos

- **Estado:** PASSED
- **Prioridad RBT:** P4 (orden 205)
- **Tiempo de ejecución:** 497 ms
- **Trazabilidad:** HU-01 / AC-16
- **Tipo / técnica:** Positivo / EP

**Precondiciones:** Pantalla "Crear cuenta" abierta

**Pasos:** 1. Enfocar el campo contraseña. 2. Escribir "Lava". 3. Completar hasta "Lava@2".

**Datos:** Lava; Lava@2

**Resultado esperado:** Junto al campo se listan 6 a 8 caracteres, letra, número y carácter especial; con "Lava" solo se marca "letra"; con "Lava@2" se marcan los 4 requisitos

**Resultado obtenido:** Coincide con lo esperado (aserciones en verde); 1 captura(s)

## Archivos

![01-p1-final.png](01-p1-final.png)

- [base-de-datos.md](base-de-datos.md)
- [consola_logs.txt](consola_logs.txt)
