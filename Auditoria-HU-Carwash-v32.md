# Auditoría QE (Shift-Left) v32: HU-Carwash.md

**Fecha:** 2026-12-17 · **Alcance:** reglas de negocio, RF-00 a RF-05, RNF-01 a RNF-04 y HU-01 a HU-08 (versión del 2026-12-17 00:30) · **Informe anterior:** [Auditoria-HU-Carwash-v31.md](Auditoria-HU-Carwash-v31.md). El análisis completo y los Gherkin de cada HU están en [Auditoria-HU-Carwash-v24.md](Auditoria-HU-Carwash-v24.md); este informe es el delta.

> **Convención:** los valores marcados con **[P]** son propuestas de QE pendientes de aprobación del Product Owner. Las referencias `L18` son líneas de [HU-Carwash.md](HU-Carwash.md).

---

## Resumen ejecutivo

**Veredicto: sin bloqueos y sin pendientes funcionales abiertos. N-21 a N-23 quedaron resueltos con una sola corrección menor pendiente (doble punto en L18). La especificación está lista para actualizar los casos de prueba.**

| HU | Título | I | N | V | E | S | T | Total /30 | v31 | Estado |
|---|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|---|
| HU-01 | Registro, acceso y recuperación | 4 | 4 | 5 | 5 | 3 | 5 | **26** | 26 | Lista |
| HU-02 | Reservas y capacidad | 3 | 3 | 5 | 5 | 3 | 5 | **24** | 24 | Lista |
| HU-03 | Estados y notificación | 3 | 3 | 5 | 5 | 3 | 5 | **24** | 24 | Lista |
| HU-04 | Atención del lavador | 3 | 3 | 5 | 5 | 4 | 4 | **24** | 24 | Casi lista |
| HU-05 | Ingreso y checklist | 3 | 4 | 5 | 5 | 3 | 5 | **25** | 25 | Lista |
| HU-06 | Cobro y tarifas | 3 | 4 | 5 | 5 | 4 | 5 | **26** | 26 | Lista |
| HU-07 | Reporte y comisiones | 3 | 3 | 5 | 5 | 3 | 5 | **24** | 24 | Lista |
| HU-08 | Alta y baja de usuarios | 4 | 3 | 5 | 5 | 3 | 5 | **26** | 25 | Lista |

I: independiente, N: negociable, V: valiosa, E: estimable, S: pequeña, T: comprobable.

### Resuelto desde la v31

| ID | Defecto | Cómo quedó |
|---|---|---|
| N-21 | La regla de bloqueo del trabajador estaba en HU-01 (clientes) | Ahora está en HU-08, bloque A (L225) y se quitó de L70 |
| N-22 | L18 sin respuesta ni segundo sentido | L18: documento de trabajador (activo o inactivo) no se registra como cliente: "Usuario se encuentra registrado" (HTTP 409); un documento de cliente tampoco puede darse de alta como trabajador |

### Hallazgos nuevos (v32)

| ID | Gravedad | Dónde | Defecto | Texto sugerido |
|---|---|---|---|---|
| N-24 | Baja | L18 | Termina en doble punto ("trabajador.."). | Dejar un solo punto. |
| N-25 | Baja | L18 | Con la regla reescrita se perdió la frase que limita los tipos de documento a DNI y Carnet de Extranjería, aunque L63 y L228 las repiten. La regla de negocio general ya no la dice. | "Solo se podrán registrar clientes con DNI (8 dígitos) o Carnet de Extranjería (9-12 caracteres)." antes de la regla de trabajadores. |
| N-26 | Baja | L225 | La regla del trabajador no dice si el bloqueo dura 1 hora ni qué mensaje y correo recibe (N-23 de la v31). | "El trabajador tiene el mismo límite de 3 intentos fallidos consecutivos; la cuenta queda bloqueada hasta que el administrador restablezca la clave, y se aplica el mismo mensaje de bloqueo." [P] |
| N-27 | Baja | L18 | El alta de un trabajador con documento de cliente no tiene mensaje propio. Solo se define el mensaje para el registro de clientes. L230 ya dice "Usuario se encuentra registrado" (HTTP 409) para documento repetido, y puede servir. | Aclarar en L230: "...incluido el documento de un cliente". |

### Consecuencia de negocio (se mantiene desde la v31)

Un trabajador no puede reservar un lavado como cliente, ni siquiera para su propio automóvil. Si el negocio quiere ofrecer lavados al personal, hará falta un procedimiento aparte.

### Pendientes funcionales

Ninguno.

---

## Paso 3: Preguntas Three Amigos (solo lo nuevo)

**Product Owner**
1. ¿El bloqueo del trabajador dura 1 hora como el del cliente o hasta que el administrador lo desbloquee?
2. ¿Un cliente contratado como trabajador debe darse de baja antes como cliente?

**Tech Lead / Arquitecto**
1. ¿La unicidad de documento se valida contra ambas poblaciones en la misma restricción?
2. ¿El mensaje "Usuario se encuentra registrado" revela que el documento pertenece a un trabajador? Conviene que sea el mismo mensaje en ambos sentidos.

## Paso 4: Escenarios Gherkin para lo nuevo

```gherkin
Feature: Reglas incorporadas en v32

  Scenario Outline: Documento de trabajador como cliente
    Given existe un trabajador "<estado>" con DNI "40112233"
    When una persona intenta registrarse como cliente con ese DNI
    Then la API responde HTTP 409 y se muestra "Usuario se encuentra registrado"

    Examples:
      | estado   |
      | Activo   |
      | Inactivo |

  Scenario: Documento de cliente como trabajador
    Given existe un cliente con DNI "40112233"
    When el administrador da de alta un trabajador con ese DNI
    Then la API responde HTTP 409 y se muestra "Usuario se encuentra registrado"

  Scenario Outline: Bloqueo del trabajador (BVA)
    Given un trabajador con <fallos> intentos fallidos consecutivos
    When inicia sesión con la clave correcta
    Then la API responde HTTP <status>

    Examples:
      | fallos | status |
      | 2      | 200    |
      | 3      | 423    |

  Scenario: Desbloqueo por el administrador
    Given un trabajador bloqueado por 3 intentos fallidos
    When el administrador restablece su clave
    Then el trabajador inicia sesión con la clave temporal y debe cambiarla (HTTP 403 PASSWORD_CHANGE_REQUIRED en el resto de acciones)
```

---

## Plan de acción recomendado

1. Corregir el doble punto de L18 y restaurar la frase sobre DNI y CE (N-24, N-25).
2. Precisar la duración del bloqueo del trabajador (N-26).
3. Actualizar los casos de prueba con los cambios de las versiones v24 a v32.
4. Dividir HU-02 y HU-08 en refinamiento: sus bloques ya están marcados.
