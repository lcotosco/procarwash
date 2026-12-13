# Auditoría QE (Shift-Left) v22: HU-Carwash.md

**Fecha:** 2026-12-10 · **Alcance:** Reglas de negocio, RF-01 a RF-05, RNF-01 a RNF-04 y HU-01 a HU-08 · **Informe anterior:** [Auditoria-HU-Carwash-v21.md](Auditoria-HU-Carwash-v21.md)

> **Convención:** los valores marcados con **[P]** son propuestas de QE y deben aprobarse antes de usarse como oráculo. Los códigos HTTP, códigos de error y estados técnicos son propuestas de diseño.

---

## Resumen ejecutivo

**Veredicto: sin bloqueos. Listo para diseñar y ejecutar casos de prueba.**

| HU | Título | I | N | V | E | S | T | Total /30 | v21 | Estado |
|---|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|---|
| HU-01 | Registro, acceso y recuperación | 4 | 4 | 5 | 5 | 3 | 5 | **26** | 26 | Lista |
| HU-02 | Reservas y capacidad | 3 | 3 | 5 | 5 | 2 | 5 | **23** | 23 | Dividir |
| HU-03 | Estados y notificación | 3 | 3 | 5 | 4 | 3 | 4 | **22** | 22 | Casi lista |
| HU-04 | Atención del lavador | 3 | 3 | 5 | 4 | 4 | 4 | **23** | 23 | Casi lista |
| HU-05 | Ingreso y checklist | 3 | 4 | 5 | 4 | 3 | 5 | **24** | 24 | Lista |
| HU-06 | Tarifas y cobro | 3 | 4 | 5 | 4 | 4 | 4 | **24** | 24 | Casi lista |
| HU-07 | Reporte y comisiones | 3 | 3 | 5 | 4 | 3 | 4 | **22** | 22 | Casi lista |
| HU-08 | Alta y baja de usuarios | 4 | 3 | 5 | 5 | 2 | 5 | **24** | 24 | Dividir |

### Resuelto desde la v21

| Hallazgo | Cómo quedó |
|---|---|
| Estado de la reserva sin escaneo | Pasa a "No asistió" y el cupo no se vuelve a ofrecer para esa hora |
| "Se libera el cupo" contradecía no reofrecerlo | Texto eliminado |
| Estados visibles por el cliente | Incluyen "No asistió" |

Las notas no cambian.

### Pendientes (no bloquean)

| HU | Pendiente |
|---|---|
| HU-02, HU-08 | Dividirlas en historias más pequeñas |
| HU-03 | Definir cuándo se considera que falló la notificación push |
| HU-04 | Qué hacer ante conflictos al sincronizar sin conexión |
| HU-06 | Contenido de la boleta y caso de efectivo insuficiente |
| HU-07 | Rango máximo de fechas y volumen del tiempo de respuesta |

---

# HU-01: Registro seguro e inicio de sesión

## Paso 1: INVEST
| Criterio | Nota | Justificación |
|---|:-:|---|
| Independent | 4 | No depende de otras HU. |
| Negotiable | 4 | No impone solución. |
| Valuable | 5 | La narrativa ya expresa el valor. |
| Estimable | 5 | Formatos, unicidad y recuperación definidos. |
| Small | 3 | Registro, inicio de sesión y recuperación en una sola HU. |
| Testable | 5 | Formatos, límites y mensajes con resultado exacto. |

## Paso 2: Vacíos y ambigüedades
| ID | Categoría | Criterio afectado | Riesgo / Impacto | Regla o RF omitido |
|---|---|---|---|---|
| H01-01 | Frontera | "correo válido" | Distintas validaciones según la capa | Patrón y longitud máxima |
| H01-02 | Flujo alterno | "enlace de un solo uso, válido por 15 minutos" | Enlace vencido o ya usado sin mensaje definido | Texto y opción de pedir otro |
| H01-03 | Ambigüedad | "Contraseña no cumple formato" | El usuario no sabe qué regla incumplió | Mostrar los requisitos junto al campo |
| H01-04 | Seguridad | Cambio de contraseña por enlace | Sesiones anteriores siguen abiertas | Cerrar sesiones y avisar el cambio |
| H01-05 | Seguridad | Solicitudes repetidas de recuperación | Envío masivo de correos a un cliente | Límite de solicitudes por hora |
| H01-06 | Flujo alterno | Botón "registrar" | Sin respuesta ante servidor caído | Timeout y reintento |
| H01-07 | Concurrencia | "tomar siempre la primera petición" | Dos dispositivos con el mismo documento | RNF-01, índice único |
| H01-08 | Seguridad | Sin factor adicional, máximo 8 | Fuerza bruta | Bloqueo por intentos |
| H01-09 | Frontera / Legal | Nombres y apellidos | Sin longitudes ni consentimiento de datos | Límites y consentimiento |
| H01-10 | Flujo alterno | Envío del enlace | Servicio de correo caído | Reintento y mensaje |
| H01-11 | Concurrencia | Botón "Recuperar contraseña" | Correos repetidos; uso como spam | Límite de solicitudes |

## Paso 3: Preguntas Three Amigos
**Product Owner**
1. ¿"Usuario se encuentra registrado" aplica también al correo repetido?
2. ¿Un enlace nuevo anula los anteriores?

**Tech Lead / Arquitecto**
1. ¿La clave de idempotencia la genera la app al abrir el formulario y cuánto se conserva?
2. ¿Índice único sobre (tipo, número) con respuesta 409?

## Paso 4: HU mejorada
**Como** cliente nuevo **quiero** crear una cuenta e iniciar sesión con mi documento y contraseña **para** reservar lavados de forma única y segura.

**Reglas** (RF-00 de autenticación **[P]**, RNF-01, RNF-04)
- DNI: 8 dígitos. CE: 9 a 12 caracteres. Unicidad por (tipo, número).
- Contraseña de 6 a 8 caracteres, con al menos 1 letra, 1 número y 1 carácter especial.
- Inicio de sesión con tipo, número y contraseña.
- Recuperación por correo: enlace de un solo uso válido 15 minutos. Vencido o usado: "Enlace caducado y/o utilizado". Esté o no registrado el correo, se responde "Si el correo está registrado, recibirás un enlace". Un enlace nuevo anula los anteriores **[P]**.
- Máximo 3 solicitudes de recuperación por hora **[P]**.
- Celular de 9 dígitos que inicia en 9. Correo válido y único.
- 5 intentos fallidos bloquean 15 minutos **[P]**.
- `idempotency_key` obligatorio en el registro; p95 ≤ 2 s **[P]**.

```gherkin
Feature: HU-01 Registro e inicio de sesión

  Scenario: Registro exitoso (Happy Path)
    Given no existe un cliente con DNI "45678912"
    When envía datos válidos con la contraseña "Lava@202"
    Then la API responde HTTP 201 y se muestra "Registro exitoso"

  Scenario Outline: Longitud de contraseña (BVA)
    When registra la contraseña "<clave>"
    Then la API responde HTTP <status> con código "<codigo>"

    Examples:
      | clave     | status | codigo             |
      | La@26     | 422    | PASSWORD_TOO_SHORT |
      | Lav@26    | 201    | OK                 |
      | Lava@202  | 201    | OK                 |
      | Lava@2026 | 422    | PASSWORD_TOO_LONG  |

  Scenario Outline: Longitud del documento (BVA)
    When registra un <tipo> de <largo> caracteres
    Then la API responde HTTP <status>

    Examples:
      | tipo | largo | status |
      | DNI  | 7     | 422    |
      | DNI  | 8     | 201    |
      | DNI  | 9     | 422    |
      | CE   | 8     | 422    |
      | CE   | 9     | 201    |
      | CE   | 12    | 201    |
      | CE   | 13    | 422    |

  Scenario: Contraseña sin carácter especial (Negativo)
    When registra la contraseña "Lava2026"
    Then la API responde HTTP 422 y se muestra "Contraseña no cumple formato"

  Scenario: Documento ya registrado (Negativo)
    Given existe un cliente con DNI "45678912"
    When se registra otra vez ese DNI
    Then la API responde HTTP 409 "DOCUMENT_ALREADY_REGISTERED"
    And se muestra "Usuario se encuentra registrado"

  Scenario: Recuperación de contraseña
    Given un cliente con correo registrado
    When presiona "Recuperar contraseña" e ingresa ese correo
    Then la API responde HTTP 202 con "Si el correo está registrado, recibirás un enlace"
    And se envía 1 enlace de un solo uso
    And el correo no contiene ninguna contraseña

  Scenario Outline: Vigencia del enlace (BVA)
    Given un enlace emitido hace <tiempo>
    When intenta usarlo
    Then la API responde HTTP <status>

    Examples:
      | tiempo | status |
      | 14:59  | 200    |
      | 15:00  | 200    |
      | 15:01  | 410    |

  Scenario: Enlace ya utilizado (Negativo)
    Given un enlace que ya se usó
    When se abre otra vez
    Then la API responde HTTP 410 y muestra "Enlace caducado y/o utilizado"

  Scenario: Correo no registrado (Negativo)
    When solicita recuperar con un correo inexistente
    Then la API responde HTTP 202 con "Si el correo está registrado, recibirás un enlace"
    And no se envía ningún correo

  Scenario Outline: Límite de solicitudes (BVA)
    Given ya hizo <previas> solicitudes en la última hora
    When solicita otra
    Then la API responde HTTP <status>

    Examples:
      | previas | status |
      | 2       | 202    |
      | 3       | 429    |

  Scenario: Doble toque y timeout
    When presiona "registrar" dos veces con el mismo idempotency_key
    Then el botón queda "disabled" y existe exactamente 1 cuenta
    And el reintento tras timeout devuelve la respuesta 201 original
```

---

# HU-02: Reservas y control de capacidad

## Paso 1: INVEST
| Criterio | Nota | Justificación |
|---|:-:|---|
| Independent | 3 | Depende de HU-01 y de los lavadores de HU-08. |
| Negotiable | 3 | Fija el QR. |
| Valuable | 5 | Es la entrada al servicio. |
| Estimable | 5 | Capacidad, límites, plazos y selección de lavador definidos. |
| Small | 2 | Crear, consultar, modificar, cancelar, elegir lavador y QR. Dividir. |
| Testable | 4 | Cupos, plazos e inasistencia con resultado exacto. |

## Paso 2: Vacíos y ambigüedades
| ID | Categoría | Criterio afectado | Riesgo / Impacto | Regla o RF omitido |
|---|---|---|---|---|
| H02-01 | Flujo alterno | "debe seleccionar obligatoriamente al lavador" | Franja con cupo pero sin lavador activo libre: no se puede reservar | Mensaje y oferta de otro horario |
| H02-02 | Flujo alterno | Reserva a menos de 2 horas | Se crea una reserva que ya no se puede modificar ni cancelar | Anticipación mínima o aviso |
| H02-03 | Concurrencia | Cancelar y volver a reservar | El cupo liberado lo toma otro cliente | Cambio atómico |
| H02-04 | Concurrencia | Elegir lavador | Dos clientes eligen al mismo en la misma franja | RNF-01, único por (lavador, franja) |
| H02-12 | Seguridad | Lista de lavadores en la app | Se exponen datos personales del trabajador | Mostrar solo nombre |
| H02-05 | Resiliencia | "Vale la hora del escaneo en la tablet" (pasa a "No asistió") | Reloj de la tablet mal configurado | Hora sincronizada con el servidor |
| H02-06 | Flujo alterno | "Solo 3 lavadores" | Con uno inactivo hay 2 cupos reales | Capacidad = min(3, activos) |
| H02-07 | Concurrencia | Último cupo | Sobreventa | RNF-01 |
| H02-08 | Concurrencia | Máximo por día | Dos celulares crean una tercera reserva | RNF-01 |
| H02-09 | Concurrencia | Modificar reserva | Se pierde el cupo antiguo sin obtener el nuevo | Cambio atómico |
| H02-10 | Seguridad | QR de atención | Falsificación o reuso | Token firmado, un solo uso |
| H02-11 | Datos | Dos reservas del cliente en la misma hora | Recepción confunde los dos QR | Identificar cada reserva |

## Paso 3: Preguntas Three Amigos
**Product Owner**
1. ¿Se avisa al cliente cuando su reserva pasa a "No asistió"?
2. ¿Se puede reservar con menos de 2 horas de anticipación, sabiendo que no se podrá cancelar?

**Tech Lead / Arquitecto**
1. ¿Restricción única por (lavador, franja) y bloqueo para el conteo diario del cliente?
2. ¿El QR se firma para poder validarlo con la tablet sin conexión?

## Paso 4: HU mejorada
**Como** cliente autenticado **quiero** reservar un horario con tipo de vehículo, paquete y lavador **para** recibir un QR que garantice mi cupo.

**Reglas** (RF-01, RNF-01, RNF-04)
- Hora Perú. Inicios válidos: 09, 10, 11, 12, 15, 16, 17.
- Máximo 3 reservas por franja; máximo 2 por cliente para el día del servicio, que pueden ser en la misma hora.
- El cliente elige obligatoriamente un lavador activo sin otra asignación en la franja; los ocupados no se pueden seleccionar.
- Modificar y cancelar hasta 2 horas antes. Al modificar se invalida el QR y se genera otro; al cancelar se invalida y no se genera otro.
- Si no se escanea el QR hasta 10 minutos después de la hora, la reserva pasa a "No asistió" (`NO_SHOW`). Vale la hora del escaneo en la tablet, aunque se sincronice después. El cupo no se vuelve a ofrecer para esa hora.
- `idempotency_key` en crear y modificar; p95 ≤ 3 s **[P]**.

```gherkin
Feature: HU-02 Reserva de lavado

  Background:
    Given hoy es 2026-12-14 08:00 hora Perú y hay 3 lavadores activos

  Scenario: Reserva exitosa (Happy Path)
    Given la franja 2026-12-15 10:00 está libre
    When el cliente confirma "Sedán", "Completo" y el lavador libre "Juan"
    Then la API responde HTTP 201, la reserva queda asignada a "Juan" y se genera 1 QR
    And quedan 2 cupos

  Scenario Outline: Límites de cupos (BVA)
    Given la franja tiene <en_franja> reservas y el cliente tiene <del_dia> ese día
    When confirma
    Then la API responde HTTP <status> con código "<codigo>"

    Examples:
      | en_franja | del_dia | status | codigo              |
      | 0         | 0       | 201    | OK                  |
      | 2         | 1       | 201    | OK                  |
      | 3         | 0       | 409    | SLOT_FULL           |
      | 0         | 2       | 409    | DAILY_LIMIT_REACHED |

  Scenario Outline: Plazo de modificación (BVA)
    Given una reserva a las 15:00
    When intenta modificarla a las <hora>
    Then la API responde HTTP <status>

    Examples:
      | hora  | status |
      | 12:59 | 200    |
      | 13:00 | 200    |
      | 13:01 | 422    |

  Scenario Outline: Plazo de cancelación (BVA)
    Given una reserva a las 15:00
    When intenta cancelarla a las <hora>
    Then la API responde HTTP <status>

    Examples:
      | hora  | status |
      | 12:59 | 200    |
      | 13:00 | 200    |
      | 13:01 | 422    |

  Scenario Outline: Liberación del cupo (BVA)
    Given una reserva a las 10:00
    When el escaneo del QR es "<escaneo>"
    Then la reserva queda "<estado>"

    Examples:
      | escaneo          | estado     |
      | a las 10:10      | En espera  |
      | ninguno a 10:11  | No asistió |

  Scenario: Escaneo sin conexión sincronizado tarde
    Given una reserva a las 10:00 y la tablet sin red
    When el QR se escanea a las 10:05 y sincroniza a las 10:30
    Then la reserva queda atendida y no pasa a "NO_SHOW"

  Scenario: Sin lavador disponible (Negativo)
    Given ningún lavador activo está libre en la franja
    When el cliente confirma
    Then la API responde HTTP 409 "NO_WASHER_AVAILABLE" y no hay QR

  Scenario: Sin elegir lavador (Negativo)
    Given hay lavadores libres en la franja
    When el cliente confirma sin elegir lavador
    Then la API responde HTTP 422 "WASHER_REQUIRED" y no hay QR

  Scenario: Mismo lavador elegido a la vez
    Given "Juan" está libre en la franja
    When A y B confirman a "Juan" al mismo tiempo
    Then uno recibe 201 y el otro 409 "WASHER_NOT_AVAILABLE"

  Scenario Outline: QR tras cambiar la reserva
    Given una reserva con el QR "Q1"
    When el cliente <accion> la reserva dentro del plazo
    Then "Q1" responde HTTP 422 al escanearse y se generan <nuevos> QR nuevos

    Examples:
      | accion   | nuevos |
      | modifica | 1      |
      | cancela  | 0      |

  Scenario: Último cupo y reintento
    Given quedan 1 cupo
    When A y B confirman a la vez
    Then uno recibe 201 y el otro 409 "SLOT_FULL"
    And el ganador que reintenta con el mismo idempotency_key recibe la misma reserva
```

---

# HU-03: Estados y notificación

## Paso 1: INVEST
| Criterio | Nota | Justificación |
|---|:-:|---|
| Independent | 3 | Depende de HU-04. |
| Negotiable | 3 | Fija push y SMS. |
| Valuable | 5 | Reduce la incertidumbre. |
| Estimable | 4 | **Deuda menor:** falta definir cuándo se considera que el push falló. |
| Small | 3 | Pantalla, push y SMS. |
| Testable | 4 | **Deuda:** "problemas" y "conexión estable" no son medibles. |

## Paso 2: Vacíos y ambigüedades
| ID | Categoría | Criterio afectado | Riesgo / Impacto | Regla o RF omitido |
|---|---|---|---|---|
| H03-01 | Ambigüedad | "problemas con la notificación push" | SMS que no sale o sale duplicado | Criterios de fallo y espera |
| H03-02 | Ambigüedad | "conexión estable" | Todo incumplimiento se atribuye a la red | Definición medible |
| H03-03 | Ambigüedad | "5 segundos (p99)" | Sin punto de inicio y fin de la medición | RNF-03 |
| H03-04 | Flujo alterno | Respaldo por SMS | Proveedor de SMS caído | Reintentos |
| H03-05 | Flujo alterno | "debe tener configurado permitir" | Permiso denegado | Tratarlo como caso de SMS |
| H03-06 | Concurrencia | Envío de aviso | Reintentos duplican push y SMS | Idempotencia por atención |
| H03-07 | Resiliencia | "visualizar el avance" | Sin red se ve un estado viejo | Hora de actualización |
| H03-08 | Flujo alterno | SMS al celular | Número equivocado: no hay forma de enterarse | Estado de entrega del SMS |

## Paso 3: Preguntas Three Amigos
**Product Owner**
1. ¿Se envía SMS también si el cliente negó el permiso? ¿Cuál es el texto?
2. ¿Se muestra al cliente la hora de la última actualización?

**Tech Lead / Arquitecto**
1. ¿Tras cuántos segundos sin aceptación del proveedor se dispara el SMS?
2. ¿Tiempo real por WebSocket, SSE o polling, y cómo se resincroniza?

## Paso 4: HU mejorada
**Como** cliente **quiero** ver el avance de mi lavado y recibir un aviso al terminar **para** recoger mi vehículo sin tener que preguntar.

**Reglas** (RF-02, RNF-03, RNF-04)
- Estados: "En espera", "En lavado", "En secado", "Listo para recoger", "Cerrado" y "No asistió". Solo lectura y solo propios.
- Push al pasar a "Listo para recoger": del commit en servidor a la aceptación del proveedor ≤ 5 s (p99), con el lavador en línea.
- SMS si el permiso está denegado, o el proveedor rechaza o no responde en 30 s **[P]**.
- Un solo aviso exitoso por atención.

```gherkin
Feature: HU-03 Seguimiento del lavado

  Scenario: Aviso push (Happy Path)
    Given push habilitado y atención "En secado"
    When el servidor confirma "Listo para recoger"
    Then la pantalla lo muestra sin recarga y el push queda "ACEPTADO_PROVEEDOR"
    And no se envía SMS

  Scenario Outline: SLA de notificación (BVA)
    When el proveedor acepta el push en t0 + <segundos>
    Then la medición es "<resultado>"

    Examples:
      | segundos | resultado    |
      | 4.999    | CUMPLE_SLA   |
      | 5.000    | CUMPLE_SLA   |
      | 5.001    | INCUMPLE_SLA |

  Scenario: Push no disponible (Negativo)
    Given el permiso de notificaciones está denegado
    When la atención pasa a "Listo para recoger"
    Then el push queda "NO_ENTREGABLE" y se envía 1 SMS

  Scenario: Reintento sin duplicados
    Given el mismo evento se procesa dos veces
    Then el cliente recibe exactamente 1 aviso
```

---

# HU-04: Atención del lavador

## Paso 1: INVEST
| Criterio | Nota | Justificación |
|---|:-:|---|
| Independent | 3 | Depende de HU-02, HU-05 y HU-08. |
| Negotiable | 3 | Fija el botón "Guardar". |
| Valuable | 5 | La narrativa expresa el valor: informar al cliente y sustentar la comisión. |
| Estimable | 4 | **Deuda menor:** el acceso ya está en HU-08; faltan los conflictos offline. |
| Small | 4 | Solo actualización de estados; la sesión es precondición. |
| Testable | 4 | **Deuda menor:** estados, secuencia y mensaje claros; faltan conflictos offline. |

## Paso 2: Vacíos y ambigüedades
| ID | Categoría | Criterio afectado | Riesgo / Impacto | Regla o RF omitido |
|---|---|---|---|---|
| H04-01 | Flujo alterno | "al confirmar el ingreso" offline | El lavador no ve "En espera" si recepción aún no sincroniza | RNF-02 entre tablets |
| H04-02 | Flujo alterno | "al confirmar el pago" | Auto nunca pagado queda abierto indefinidamente | Escalamiento |
| H04-03 | Seguridad | Clave temporal "letras, número o alfanumericos" | Temporal débil mientras no se cambie | Vigencia de la clave temporal |
| H04-04 | Flujo alterno | "aviso verbal" | El aviso puede llegar antes que el estado en la tablet | Refresco de la lista |
| H04-05 | Flujo alterno | Correo de credenciales | No llega y el trabajador no puede ingresar (N-25) | Reenvío |
| H04-06 | Flujo alterno | "No permite retroceder" | Un error no se puede corregir | Corrección por administrador |
| H04-07 | Concurrencia | Cola offline | Cambio antiguo choca con uno nuevo | Versionado, RNF-01 |
| H04-08 | Resiliencia | "memoria cache" | Al cerrar la app se pierden cambios | Almacenamiento persistente, RNF-02 |
| H04-09 | Seguridad | Clave por correo | Exposición en texto plano | Cambio en el primer ingreso |

## Paso 3: Preguntas Three Amigos
**Product Owner**
1. ¿Qué hace si le avisan antes de que la tablet muestre "En espera"?
2. ¿Quién corrige un estado marcado por error?

**Tech Lead / Arquitecto**
1. ¿Cómo se envían los cambios offline en orden y qué se hace ante un 409?
2. ¿Cuánto tiempo sigue válida la tablet con sesión abierta sin actividad?

## Paso 4: HU mejorada
**Como** lavador **quiero** registrar el avance de mis atenciones asignadas **para** informar al cliente y que el servicio cuente para mi comisión.

**Reglas** (RF-02, RNF-01, RNF-02, RNF-04)
- Requiere sesión iniciada (HU-08), solo en tablets del carwash reconocidas.
- Ve solo sus atenciones, con vehículo y paquete.
- Marca "En lavado" → "En secado" → "Listo para recoger", en secuencia. "En espera" y "Cerrado" los pone el sistema.
- Cada guardado lleva `idempotency_key` y `version`. Cola offline persistente y ordenada.

```gherkin
Feature: HU-04 Atención del lavado

  Scenario: Inicio del lavado (Happy Path)
    Given una atención asignada "En espera" con version 1
    When selecciona "En lavado" y presiona "Guardar"
    Then la API responde HTTP 200, version 2 y se muestra "Se guardó correctamente"

  Scenario Outline: Fronteras de transición
    Given una atención en "<actual>"
    When guarda "<nuevo>"
    Then la API responde HTTP <status>

    Examples:
      | actual             | nuevo              | status |
      | En espera          | En lavado          | 200    |
      | En lavado          | En secado          | 200    |
      | En secado          | Listo para recoger | 200    |
      | En espera          | En secado          | 409    |
      | En secado          | En lavado          | 409    |
      | Listo para recoger | Cerrado            | 403    |

  Scenario: Atención de otro lavador (Negativo)
    When intenta cambiar una atención no asignada
    Then la API responde HTTP 403 "NOT_ASSIGNED"

  Scenario: Sin conexión y doble toque
    Given la tablet sin red
    When guarda "En lavado" dos veces con el mismo idempotency_key
    Then hay 1 cambio "PENDIENTE_SINCRONIZACION"
    And al volver la red se aplica exactamente una vez
```

---

# HU-05: Ingreso y daños previos

## Paso 1: INVEST
| Criterio | Nota | Justificación |
|---|:-:|---|
| Independent | 3 | Depende del QR de HU-02. |
| Negotiable | 4 | Libertad de diseño. |
| Valuable | 5 | Protege ante reclamos. |
| Estimable | 4 | **Deuda menor:** falta el QR sin conexión. |
| Small | 3 | QR, evidencia y offline; el cierre ya pasó a HU-06. |
| Testable | 5 | Placa, ventana del QR, fotos, nota y mensaje definidos. Detalle menor: unidad de los 10 MB. |

## Paso 2: Vacíos y ambigüedades
| ID | Categoría | Criterio afectado | Riesgo / Impacto | Regla o RF omitido |
|---|---|---|---|---|
| H05-01 | Ambigüedad | "10 megabytes" | 10.000.000 o 10.485.760 bytes | Valor en bytes |
| H05-02 | Flujo alterno | "Si se intenta continuar sin ingresar la placa" | Placa con formato incorrecto sin mensaje | Texto para formato inválido |
| H05-03 | Regla inexacta | "Sin daños visibles" | ¿Marca automática o manual? | Obligatoriedad |
| H05-04 | Frontera | "formato XXX-XXX" | No dice si el guion se digita o se agrega solo, ni si se aceptan minúsculas | Máscara y paso a mayúsculas |
| H05-05 | Seguridad | Solo fotografías inmutables | Las notas sí se podrían alterar | RNF-04 |
| H05-06 | Flujo alterno | QR fuera de ventana, cancelado o ilegible | Recepción sin respuesta | Mensajes y búsqueda manual |
| H05-07 | Flujo alterno | Cámara denegada | No hay evidencia | Permisos |
| H05-08 | Concurrencia | Escaneo en dos tablets | Atenciones duplicadas | RNF-01 |
| H05-09 | Resiliencia | QR sin conexión | No se valida o se usa el reloj del equipo | RNF-02 |

## Paso 3: Preguntas Three Amigos
**Product Owner**
1. ¿Qué se hace con el cliente que llega a los 11 minutos?
2. ¿Las notas también son inalterables?

**Tech Lead / Arquitecto**
1. ¿El QR firmado se valida localmente y se confirma al sincronizar?
2. ¿Hash por foto y hora de servidor como evidencia?

## Paso 4: HU mejorada
**Como** recepcionista **quiero** escanear la reserva y registrar placa, notas y fotos **para** iniciar la atención con evidencia inalterable.

**Reglas** (RF-03, RNF-01, RNF-02, RNF-04)
- Acceso: recepcionista y administrador, en tablets del carwash reconocidas.
- QR válido desde 15 minutos antes hasta 10 minutos después, ambos inclusive **[P]**.
- Placa obligatoria de 6 caracteres alfanuméricos con guion, formato XXX-XXX. QR de un solo uso.
- 0 a 3 fotos JPEG/PNG de hasta 10.485.760 bytes **[P: unidad]**; sin fotos, "Sin daños visibles". Nota de 0 a 100 caracteres.
- Fotos y notas **[P]** no se editan, eliminan ni agregan.

```gherkin
Feature: HU-05 Ingreso del vehículo

  Scenario: Ingreso con evidencia (Happy Path)
    Given reserva a las 10:00 y son las 09:55
    When escanea el QR y guarda "ABC-123", una nota y 2 fotos
    Then la API responde HTTP 201 y la atención queda "En espera"

  Scenario Outline: Ventana del QR (BVA)
    Given reserva a las 10:00
    When escanea a las <hora>
    Then la API responde HTTP <status>

    Examples:
      | hora  | status |
      | 09:44 | 422    |
      | 09:45 | 200    |
      | 10:10 | 200    |
      | 10:11 | 422    |

  Scenario Outline: Límites de evidencia (BVA)
    When guarda <fotos> fotos de <bytes> bytes y una nota de <nota> caracteres
    Then la API responde HTTP <status>

    Examples:
      | fotos | bytes    | nota | status |
      | 0     | -        | 0    | 201    |
      | 3     | 10485760 | 100  | 201    |
      | 4     | 1000     | 10   | 422    |
      | 1     | 10485761 | 10   | 413    |
      | 1     | 1000     | 101  | 422    |

  Scenario Outline: Longitud de placa (BVA)
    When guarda la placa "<placa>"
    Then la API responde HTTP <status>

    Examples:
      | placa   | status |
      | ABC-12   | 422    |
      | ABC-123  | 201    |
      | ABC-1234 | 422    |
      | ABC123   | 422    |

  Scenario: QR reutilizado (Negativo)
    Given un QR que ya inició una atención
    When se escanea otra vez
    Then la API responde HTTP 409 "QR_ALREADY_USED" y no se crea otra atención

  Scenario: Placa vacía (Negativo)
    When presiona "Guardar" sin placa
    Then se muestra "Para continuar, debe ingresar placa del automóvil" y no se crea la atención

  Scenario: Sin conexión y doble toque
    Given la tablet sin red y un QR válido
    When presiona "Guardar" dos veces
    Then hay 1 atención "PENDIENTE_SINCRONIZACION"
    And al volver la red el servidor tiene 1 atención con placa, notas y fotos
```

---

# HU-06: Tarifas y cobro

## Paso 1: INVEST
| Criterio | Nota | Justificación |
|---|:-:|---|
| Independent | 3 | Depende de la atención de HU-05. |
| Negotiable | 4 | No impone diseño. |
| Valuable | 5 | Es el ingreso del negocio. |
| Estimable | 4 | **Deuda menor:** falta el formato y contenido de la boleta. |
| Small | 4 | Acotada. |
| Testable | 4 | **Deuda:** falta el caso de efectivo insuficiente. |

## Paso 2: Vacíos y ambigüedades
| ID | Categoría | Criterio afectado | Riesgo / Impacto | Regla o RF omitido |
|---|---|---|---|---|
| H06-01 | Flujo alterno | "No hay anulación" | Un toque erróneo en "Pagar" no se puede revertir | Confirmar o cancelar en el diálogo |
| H06-02 | Regla inexacta | "recibe o no la notificación" | No dice en qué estado se puede cobrar | "Listo para recoger" |
| H06-03 | Flujo alterno | Diálogo de vuelto | Recibido menor que el total | Validación |
| H06-04 | Flujo alterno | "Se emite la boleta" | Impresora o servicio caído con el pago ya registrado | Reimpresión, RF-04 |
| H06-05 | Flujo alterno | Entrega del auto | Nadie confirma la entrega | Regla de negocio de entrega |
| H06-06 | Concurrencia | Botón "Pagar" | Doble cobro entre cajas | RNF-01 |
| H06-07 | Resiliencia | "Pagar" sin red | Efectivo cobrado sin registro | RNF-02 no cubre caja |
| H06-08 | Seguridad | Monto | Payload alterado | RNF-04 |
| H06-09 | Frontera | Céntimos | No hay monedas de 1 céntimo para el vuelto | Redondeo |

## Paso 3: Preguntas Three Amigos
**Product Owner**
1. ¿Boleta impresa o digital, y con qué datos?
2. Si la boleta falla, ¿se puede reimprimir y quién entrega el auto tras verificar el pago?

**Tech Lead / Arquitecto**
1. ¿Restricción de un pago por atención además del `idempotency_key`?
2. ¿Caja se bloquea sin conexión?

## Paso 4: HU mejorada
**Como** cajero **quiero** cobrar en efectivo el total calculado por el sistema **para** registrar el pago una sola vez y entregar el vuelto exacto.

**Reglas** (RF-04, RNF-01, RNF-04)

| Paquete | Sedán | SUV | Camioneta |
|---|---|---|---|
| Básico | S/ 15.00 | S/ 20.00 | S/ 25.00 |
| Completo | S/ 30.00 | S/ 40.00 | S/ 50.00 |

- Se cobra solo en "Listo para recoger" **[P]**, llegue o no la notificación.
- Diálogo con total, recibido y vuelto; recibido ≥ total.
- "Pendiente" → "Pagado" → atención "Cerrado". Sin anulación.
- Se emite 1 boleta por pago. El auto no se entrega sin pago.

```gherkin
Feature: HU-06 Cobro en efectivo

  Scenario: Cobro exitoso (Happy Path)
    Given un SUV con paquete Completo en "Listo para recoger"
    When el cajero registra 50.00 recibidos y confirma
    Then la API responde HTTP 201 con total 40.00 y vuelto 10.00
    And el pago queda "Pagado", la atención "Cerrado" y se emite 1 boleta

  Scenario Outline: Efectivo recibido (BVA)
    Given total <total>
    When recibe <recibido>
    Then la API responde HTTP <status> con vuelto <vuelto>

    Examples:
      | total | recibido | status | vuelto |
      | 15.00 | 14.99    | 422    | -      |
      | 15.00 | 15.00    | 201    | 0.00   |
      | 15.00 | 15.01    | 201    | 0.01   |
      | 50.00 | 49.99    | 422    | -      |
      | 50.00 | 50.00    | 201    | 0.00   |
      | 50.00 | 50.01    | 201    | 0.01   |

  Scenario: Cobro antes de terminar (Negativo)
    Given una atención "En secado"
    When intenta pagar
    Then la API responde HTTP 409 "ORDER_NOT_READY" y sigue "Pendiente"

  Scenario: Doble toque y timeout
    When confirma dos veces con el mismo idempotency_key
    Then existe 1 pago y 1 boleta
    And otra caja recibe HTTP 409 "ORDER_ALREADY_PAID"
```

---

# HU-07: Reporte de ingresos y comisiones

## Paso 1: INVEST
| Criterio | Nota | Justificación |
|---|:-:|---|
| Independent | 3 | Depende de pagos y asignaciones. |
| Negotiable | 3 | Presentación flexible. |
| Valuable | 5 | Cuadre y pago al personal. |
| Estimable | 4 | **Deuda menor:** falta el rango máximo. |
| Small | 3 | Ventas y comisiones juntas. |
| Testable | 4 | **Deuda:** el p99 no dice para qué volumen. |

## Paso 2: Vacíos y ambigüedades
| ID | Categoría | Criterio afectado | Riesgo / Impacto | Regla o RF omitido |
|---|---|---|---|---|
| H07-01 | Ambigüedad | "desglosado por operario" | Operario o lavador | Término único |
| H07-02 | Contradicción | "menor a 5 segundos" vs RNF-03 "menor o igual" | Distinto veredicto en el límite | Mismo operador |
| H07-03 | Frontera | Rango de fechas | Años de datos; fechas futuras | Rango máximo |
| H07-04 | Ambigüedad | "por día" | Sin zona horaria declarada en el reporte | Hora Perú |
| H07-05 | Flujo alterno | Generar | Rango sin ventas o sin respuesta | Estado vacío y timeout, RF-05 |
| H07-06 | Flujo alterno | "productividad operativa" (RF-05) | La HU no la muestra | Autos por lavador |
| H07-07 | Concurrencia | Pagos durante la consulta | Totales que no cuadran entre sí | Corte consistente |
| H07-08 | Concurrencia | Reasignación por baja | Comisión pasa a quien no lavó | Lavador al momento del pago |
| H07-09 | Seguridad | "visualizar la opción" | Endpoint accesible | RNF-04 |

## Paso 3: Preguntas Three Amigos
**Product Owner**
1. ¿Cuál es el rango máximo y se requiere exportar a Excel o PDF?
2. ¿"Productividad" significa autos atendidos por lavador?

**Tech Lead / Arquitecto**
1. ¿El p99 se mide para 31 días y cuántas ventas?
2. ¿El pago guarda el lavador asignado para reproducir reportes?

## Paso 4: HU mejorada
**Como** administrador **quiero** un reporte de ventas pagadas por rango de fechas **para** cuadrar la caja y pagar comisiones sin cálculos manuales.

**Reglas** (RF-05, RNF-01, RNF-04)
- Solo administrador. Hora Perú.
- Solo pagos "Pagado"; incluye lavadores activos e inactivos.
- Comisión sobre el precio pagado, al lavador asignado: Sedán 10 %, SUV 12 %, Camioneta 15 %.
- Inicio ≤ fin, máximo 31 días y sin fechas futuras **[P]**.
- Total en efectivo, por paquete, por lavador, por día y hora de corte.
- Generación < 5 s (p99).

```gherkin
Feature: HU-07 Reporte de ventas

  Scenario: Liquidación diaria (Happy Path)
    Given "Juan Pérez" tiene el 2026-12-09 un Completo de Sedán y un Básico de Camioneta pagados
    When consulta del 2026-12-09 al 2026-12-09
    Then muestra ventas 55.00 y comisión 6.75

  Scenario Outline: Comisión por venta
    Then una venta de "<vehiculo>" por <precio> genera <comision>

    Examples:
      | vehiculo  | precio | comision |
      | Sedán     | 15.00  | 1.50     |
      | Sedán     | 30.00  | 3.00     |
      | SUV       | 20.00  | 2.40     |
      | SUV       | 40.00  | 4.80     |
      | Camioneta | 25.00  | 3.75     |
      | Camioneta | 50.00  | 7.50     |

  Scenario Outline: Rango de fechas (BVA)
    Given hoy es 2026-12-10
    When consulta desde <inicio> hasta <fin>
    Then la API responde HTTP <status>

    Examples:
      | inicio     | fin        | status |
      | 2026-12-09 | 2026-12-09 | 200    |
      | 2026-12-10 | 2026-12-09 | 422    |
      | 2026-11-09 | 2026-12-09 | 200    |
      | 2026-11-08 | 2026-12-09 | 422    |

  Scenario: Rol no autorizado (Negativo)
    Given un usuario "cajero"
    When invoca el reporte
    Then la API responde HTTP 403 sin datos

  Scenario: Doble clic y timeout
    When presiona "Generar" y no hay respuesta en 15 s [P]
    Then el botón estuvo "disabled", se muestra "Reintente" y no cambia ningún dato
```

---

# HU-08: Alta y baja de usuarios

## Paso 1: INVEST
| Criterio | Nota | Justificación |
|---|:-:|---|
| Independent | 4 | Habilita a los demás módulos. |
| Negotiable | 3 | Impone clave por correo. |
| Valuable | 5 | Sin cuentas no se opera. |
| Estimable | 5 | Alta, baja, reasignación y cancelación definidas. |
| Small | 2 | Acceso de todo el personal, alta, baja, reactivación y reasignación. Dividir. |
| Testable | 4 | Alta, baja, política de clave y canales definidos. Mensajes al cliente definidos. |

## Paso 2: Vacíos y ambigüedades
| ID | Categoría | Criterio afectado | Riesgo / Impacto | Regla o RF omitido |
|---|---|---|---|---|
| H08-01 | Flujo alterno | "Tu reserva fue reasignada a otro lavador." | El cliente pierde al lavador que eligió y no sabe cuál le tocó | Nombre del nuevo lavador y opción de cancelar |
| H08-02 | Concurrencia | "como mínimo 2 administradores activos" | Dos bajas simultáneas dejan menos de 2 | RNF-01 |
| H08-03 | Flujo alterno | "El cambio de estado es en viceversa" | Al reactivar vuelve la clave antigua | Clave temporal al reactivar |
| H08-04 | Seguridad | "restablece con una clave temporal" | No dice si obliga a cambiarla ni cuánto dura | Cambio obligatorio y vigencia |
| H08-05 | Flujo alterno | Envío de accesos | Correo caído o mal escrito | Reenvío |
| H08-06 | Flujo alterno | Ciclo de vida | No se pueden editar datos ni rol | Edición de usuario |
| H08-07 | Frontera | Puesta en marcha | No dice cómo se crean los 2 primeros administradores | Carga inicial |
| H08-08 | Concurrencia | "Registrar" y "Guardar" | Usuarios duplicados | RNF-01 |
| H08-09 | Seguridad | Clave inicial por correo | Sigue válida indefinidamente si nunca ingresa | Vigencia de la clave temporal |
| H08-10 | Seguridad | "dispositivo no reconocido" | No se define cómo se registra o revoca una tablet | Registro de equipos |

## Paso 3: Preguntas Three Amigos
**Product Owner**
1. ¿Puede el cliente cancelar si no acepta al lavador reasignado, incluso a menos de 2 horas?
2. ¿Se avisa al administrador cuando una baja está bloqueada por el mínimo de 2?

**Tech Lead / Arquitecto**
1. ¿Cómo se registra una tablet y cómo se crean los 2 primeros administradores?
2. ¿La baja y la reasignación son una sola transacción?

## Paso 4: HU mejorada
**Como** administrador **quiero** dar de alta y baja a trabajadores con un rol **para** que solo el personal vigente acceda a sus funciones.

**Reglas** (RF-00 **[P]**, RNF-01, RNF-04)
- Un rol obligatorio: Administrador, Lavador, Recepcionista o Cajero.
- Estados "Activo" e "Inactivo", con cambio en ambos sentidos. DNI de 8 dígitos o CE de 9 a 12 caracteres, sin repetir.
- Usuario = número de documento; clave temporal aleatoria de 8, cambio obligatorio al primer ingreso. La nueva clave tiene 6 a 8 caracteres con al menos 1 letra, 1 número y 1 carácter especial.
- Clave olvidada: la restablece el administrador con una clave temporal de cambio obligatorio **[P: temporal]**.
- La baja revoca sesiones al instante. Cada reserva futura se reasigna a otro lavador libre en la franja; si no hay, se cancela e invalida su QR. En ambos casos se notifica al cliente por push y SMS: "Tu reserva fue reasignada a otro lavador." o "Tu reserva fue cancelada por falta de lavador disponible."
- Como mínimo 2 administradores activos.

```gherkin
Feature: HU-08 Usuarios

  Scenario: Alta de lavador (Happy Path)
    Given no existe el DNI "40112233"
    When el administrador lo registra con rol "Lavador"
    Then la API responde HTTP 201, estado "Activo" y se envía 1 correo

  Scenario Outline: Administradores mínimos (BVA)
    Given hay <admins> administradores activos
    When da de baja a uno
    Then la API responde HTTP <status>

    Examples:
      | admins | status |
      | 3      | 200    |
      | 2      | 409    |

  Scenario: Reactivación
    Given un cajero "Inactivo"
    When el administrador lo cambia a "Activo"
    Then la API responde HTTP 200 y debe cambiar una clave temporal al ingresar [P]

  Scenario Outline: Baja de un lavador con una reserva futura
    Given un lavador con 1 reserva futura y <libres> lavadores libres en esa franja
    When el administrador lo cambia a "Inactivo"
    Then la API responde HTTP 200 y la reserva queda "<estado>"
    And se notifica al cliente por push y SMS con "<mensaje>"

    Examples:
      | libres | estado     | mensaje                                                  |
      | 1      | REASIGNADA | Tu reserva fue reasignada a otro lavador.                |
      | 0      | CANCELADA  | Tu reserva fue cancelada por falta de lavador disponible. |

  Scenario: Documento ya registrado (Negativo)
    Given existe un trabajador con DNI "40112233"
    When el administrador lo registra otra vez
    Then la API responde HTTP 409 y se muestra "Usuario se encuentra registrado"

  Scenario Outline: Nueva clave del trabajador (BVA)
    Given un cajero con la clave temporal
    When guarda la contraseña "<clave>"
    Then la API responde HTTP <status>

    Examples:
      | clave     | status |
      | La@26     | 422    |
      | Lav@26    | 200    |
      | Lava@202  | 200    |
      | Lava@2026 | 422    |
      | Lava2026  | 422    |

  Scenario: Sesión revocada
    Given un cajero con sesión abierta
    When pasa a "Inactivo"
    Then su siguiente petición recibe HTTP 401 "SESSION_REVOKED"

  Scenario: Primer ingreso (Negativo)
    Given un cajero con la clave temporal sin cambiar
    When inicia sesión e intenta usar caja
    Then la API responde HTTP 403 "PASSWORD_CHANGE_REQUIRED"

  Scenario: Cambio de clave en el primer ingreso
    Given un cajero con la clave temporal
    When guarda una contraseña nueva válida
    Then la API responde HTTP 200 y se muestra "Contraseña actualizada"

  Scenario: Doble toque y fallo de correo
    When presiona "Registrar" dos veces con el mismo idempotency_key y el correo falla
    Then existe 1 usuario con invitación "PENDIENTE_ENVIO" y se puede reenviar
```

---

## Plan de acción recomendado

1. Diseñar o actualizar los casos de prueba.
2. En refinamiento: dividir HU-02 y HU-08 y definir cliente que no llega.
3. Sustituir "mensaje amigable" por textos exactos y aprobar los valores **[P]**.
4. Actualizar los casos de prueba existentes con los cambios de HU-02 y HU-08.

### Nota sobre el método
Las fronteras ±0.01 se aplican a montos (HU-06). En las demás el BVA usa la unidad natural de cada regla. Las erratas del original ("asginado", "carácteres", "almenos", "salidad", "cúpon") conviene corregirlas antes de usar los textos en pantalla.
