# TC-152: Mostrar junto al campo los requisitos de la contraseña y los cumplidos

**Resultado:** Aprobado (534 ms)

**Trazabilidad:** HU-01 / AC-16

**Tipo:** Positivo

**Técnica:** EP

**Precondiciones:** Pantalla "Crear cuenta" abierta

**Pasos:** 1. Enfocar el campo contraseña. 2. Escribir "Lava". 3. Completar hasta "Lava@2".

**Datos de Entrada:** Lava; Lava@2

**Resultado Esperado:** Junto al campo se listan 6 a 8 caracteres, letra, número y carácter especial; con "Lava" solo se marca "letra"; con "Lava@2" se marcan los 4 requisitos

## Evidencias

![01-p1-final.png](01-p1-final.png)

- [base-de-datos.md](base-de-datos.md)
