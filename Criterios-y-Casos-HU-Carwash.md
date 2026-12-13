# Criterios de aceptación y casos de prueba: Car Wash

**Fecha:** 2026-12-10 · **Actualizado:** 2026-12-11 ([estrategia RBT](Estrategia-RBT-HU-Carwash.md)) y 2026-12-12 ([revisión SBTM](Exploratorio-SBTM-HU-Carwash.md)) · **Fuente:** [HU-Carwash.md](HU-Carwash.md) · **Apoyo:** [Auditoria-HU-Carwash-v22.md](Auditoria-HU-Carwash-v22.md) · **CSV:** [Casos-Prueba-HU-Carwash.csv](Casos-Prueba-HU-Carwash.csv)

## 1. Resumen y supuestos

### Evaluación por historia

| HU | Título | Evaluación | AC | Casos | Pos. | Neg. | Lím. | Vacíos por definir |
|---|---|---|--:|--:|--:|--:|--:|---|
| HU-01 | Registro seguro e inicio de sesión | Testeable | 9 | 19 | 3 | 10 | 6 | Longitud máxima de nombres y correo; límite de intentos de login; si un enlace nuevo anula el anterior; mensaje exacto para correo repetido. |
| HU-02 | Gestión de reservas y control de capacidad | Testeable; conviene dividirla | 8 | 26 | 5 | 12 | 9 | Anticipación mínima para reservar; si cancelar libera cupo y descuenta del límite diario; mensaje cuando no hay lavador libre. |
| HU-03 | Estados y notificación en tiempo real | Parcial | 4 | 9 | 2 | 6 | 1 | No se define cuándo falló el push (define el disparo del SMS), ni qué es 'conexión estable', ni el texto del aviso. |
| HU-04 | Atención de lavados (lavador) | Testeable salvo conflictos offline | 4 | 8 | 3 | 5 | 0 | Resolución de conflictos al sincronizar; quién corrige un estado marcado por error. |
| HU-05 | Ingreso y daños previos (checklist) | Testeable | 7 | 18 | 3 | 9 | 6 | Unidad exacta de los 10 MB; mensaje para placa con formato inválido y QR fuera de ventana; si la nota es inalterable. |
| HU-06 | Cálculo de tarifas y cobro | Parcial | 5 | 12 | 4 | 5 | 3 | Efectivo insuficiente, estado en que se permite cobrar, contenido de la boleta, cancelar el diálogo y cobro sin conexión. |
| HU-07 | Reporte de ingresos y comisiones | Parcial | 5 | 9 | 3 | 3 | 3 | Rango máximo de fechas; volumen de datos para el p99; comisión cuando hay reasignación; formato de 'hora de corte'. |
| HU-08 | Alta y bajas de usuarios y roles | Testeable; conviene dividirla | 8 | 21 | 7 | 11 | 3 | Vigencia de la clave temporal; registro de tablets; creación de los 2 primeros administradores. |
| **Total** | | | **50** | **122** | **30** | **61** | **31** | |

### Supuestos aplicados
Las reglas propuestas que no estaban en el documento fuente se aprobaron el 2026-12-12 y ya son criterio de fallo.

1. Los códigos HTTP, códigos de error e `idempotency_key` de la API son diseño propuesto, aprobado el 2026-12-12.
2. Todas las horas son de Perú, con precisión de minutos, salvo la vigencia del enlace de recuperación, que se mide en segundos. Los límites "hasta" son inclusivos.
3. Franjas válidas: inicio a las 09, 10, 11, 12, 15, 16 y 17 h.
4. Cancelar libera el cupo y no cuenta para el máximo de 2 reservas diarias.
5. Se cobra solo en "Listo para recoger" y el efectivo recibido debe cubrir el total.
6. 10 MB = 10.485.760 bytes.
7. El SMS se dispara si el push no está permitido, da error o no responde en 30 s.
8. El BVA de efectivo usa pasos de S/ 0.10, la moneda de menor valor en circulación.
9. Nombres, documentos, celulares y correos son datos ficticios de prueba.
10. El entorno de pruebas permite fijar el reloj del servidor y de las tablets: cada caso se ejecuta en la fecha y hora que indica, aunque ya haya pasado en el calendario real.
11. En TC-023, TC-029 y TC-030 los códigos de rechazo son los aprobados el 2026-12-12.
12. Reglas confirmadas el 2026-12-11: escanear requiere conexión a internet; un QR usado, cancelado o reemplazado al modificar la reserva muestra "QR no disponible"; escanear sin conexión muestra "No se encuentra conectado a una red"; no se puede dar de baja a un lavador que está lavando un automóvil (estados "En lavado" y "En secado"), y el administrador ve "Lavador con asignación en curso y/o pendiente".
13. Reglas confirmadas el 2026-12-12: el QR se consume al escanearlo, aunque el ingreso no se guarde, y si ya no sirve no se realiza la atención. No se puede dar de baja a un lavador con autos pendientes ("En espera", "En lavado" o "En secado"); "Listo para recoger" no cuenta como pendiente. Las reservas futuras sin ingreso no bloquean la baja: se reasignan o cancelan. Al reactivar un usuario se emite una clave temporal y la anterior deja de funcionar.
14. Confirmado el 2026-12-12: el proveedor de push permite evitar la entrega de un aviso tardío, por lo que TC-120 es ejecutable.

## 2. Criterios de aceptación (BDD / Gherkin)

### HU-01: Registro seguro e inicio de sesión

```gherkin
# language: es
Característica: HU-01 Registro, inicio de sesión y recuperación

  Escenario: AC-01 - Registro exitoso
    Dado que no existe un cliente con DNI "45678912" ni con el correo "ana.perez@dominio.com"
    Cuando completa el formulario con datos válidos y presiona "Registrar"
    Entonces se crea exactamente una cuenta y se muestra "Registro exitoso"

  Esquema del escenario: AC-02 - Formato de documento
    Cuando registra un <tipo> de <largo> caracteres
    Entonces el registro es "<resultado>"

    Ejemplos:
      | tipo | largo | resultado |
      | DNI  | 7     | rechazado |
      | DNI  | 8     | aceptado  |
      | DNI  | 9     | rechazado |
      | CE   | 8     | rechazado |
      | CE   | 9     | aceptado  |
      | CE   | 12    | aceptado  |
      | CE   | 13    | rechazado |

  Esquema del escenario: AC-03 - Formato de contraseña
    Cuando registra la contraseña "<clave>"
    Entonces el resultado es "<resultado>"

    Ejemplos:
      | clave     | resultado                  |
      | La@26     | Contraseña no cumple formato |
      | Lav@26    | Registro exitoso           |
      | Lava@202  | Registro exitoso           |
      | Lava@2026 | Contraseña no cumple formato |
      | Lava2026  | Contraseña no cumple formato |
      | Lava@abc  | Contraseña no cumple formato |
      | 1234@567  | Contraseña no cumple formato |

  Esquema del escenario: AC-04 - Celular y correo
    Cuando registra el celular "<celular>" y el correo "<correo>"
    Entonces el registro es "<resultado>"

    Ejemplos:
      | celular    | correo                | resultado |
      | 987654321  | ana.perez@dominio.com | aceptado  |
      | 887654321  | ana.perez@dominio.com | rechazado |
      | 98765432   | ana.perez@dominio.com | rechazado |
      | 9876543210 | ana.perez@dominio.com | rechazado |
      | 987654321  | ana.perez@            | rechazado |

  Escenario: AC-05 - Unicidad de documento y correo
    Dado un cliente registrado con DNI "45678912" y correo "ana.perez@dominio.com"
    Cuando se intenta otro registro con ese documento o ese correo
    Entonces no se crea la cuenta y se muestra "Usuario se encuentra registrado"

  Escenario: AC-06 - Registro idempotente
    Cuando presiona "Registrar" varias veces con el mismo valor de idempotencia
    Entonces solo se procesa la primera petición

  Escenario: AC-07 - Inicio de sesión
    Dado un cliente registrado
    Cuando ingresa tipo, número de documento y contraseña correctos
    Entonces accede a la aplicación sin segundo factor

  Esquema del escenario: AC-08 - Recuperación sin revelar cuentas
    Cuando solicita recuperar la contraseña con el correo "<correo>"
    Entonces ve "Si el correo está registrado, recibirás un enlace"
    Y se envían <envios> correos

    Ejemplos:
      | correo                | envios |
      | ana.perez@dominio.com | 1      |
      | nadie@dominio.com     | 0      |

  Esquema del escenario: AC-09 - Enlace de un solo uso y 15 minutos
    Dado un enlace emitido hace <tiempo> y en estado "<uso>"
    Cuando lo abre
    Entonces el resultado es "<resultado>"

    Ejemplos:
      | tiempo | uso      | resultado                     |
      | 14:59  | sin usar | permite crear la contraseña   |
      | 15:01  | sin usar | Enlace caducado y/o utilizado |
      | 02:00  | usado    | Enlace caducado y/o utilizado |
```

### HU-02: Gestión de reservas y control de capacidad

```gherkin
# language: es
Característica: HU-02 Reservas y capacidad

  Escenario: AC-01 - Reserva confirmada con QR
    Dado un cliente autenticado y la franja 2026-12-15 10:00 libre
    Cuando elige vehículo, paquete y lavador libre y confirma
    Entonces se crea la reserva y se genera un QR de atención

  Esquema del escenario: AC-02 - Horario de atención
    Cuando intenta reservar a las <hora>
    Entonces la franja está "<disponibilidad>"

    Ejemplos:
      | hora  | disponibilidad |
      | 08:00 | no ofrecida    |
      | 09:00 | ofrecida       |
      | 12:00 | ofrecida       |
      | 13:00 | no ofrecida    |
      | 15:00 | ofrecida       |
      | 17:00 | ofrecida       |
      | 18:00 | no ofrecida    |

  Esquema del escenario: AC-03 - Cupos por franja y límite diario
    Dado una franja con <en_franja> reservas y un cliente con <del_dia> reservas ese día
    Cuando confirma una reserva
    Entonces el resultado es "<resultado>"

    Ejemplos:
      | en_franja | del_dia | resultado |
      | 2         | 0       | creada    |
      | 3         | 0       | rechazada |
      | 0         | 1       | creada    |
      | 0         | 2       | rechazada |

  Escenario: AC-04 - Lavador obligatorio y sin doble asignación
    Dado que "Juan Quispe" ya tiene una reserva el 2026-12-15 10:00
    Cuando otro cliente reserva esa franja
    Entonces no puede seleccionar a "Juan Quispe" ni confirmar sin elegir lavador

  Esquema del escenario: AC-05 - Plazo para modificar o cancelar
    Dado una reserva a las 15:00
    Cuando intenta <accion> a las <hora>
    Entonces la operación es "<resultado>"

    Ejemplos:
      | accion    | hora  | resultado |
      | modificar | 13:00 | aceptada  |
      | modificar | 13:01 | rechazada |
      | cancelar  | 13:00 | aceptada  |
      | cancelar  | 13:01 | rechazada |

  Esquema del escenario: AC-06 - Vigencia del QR tras cambios
    Dado una reserva con el QR "Q1"
    Cuando el cliente <accion> la reserva
    Entonces "Q1" queda inválido y se generan <nuevos> QR

    Ejemplos:
      | accion   | nuevos |
      | modifica | 1      |
      | anula    | 0      |

  Escenario: AC-07 - Inasistencia
    Dado una reserva a las 10:00 sin escaneo
    Cuando pasan las 10:10
    Entonces la reserva queda "No asistió" y el cupo no se vuelve a ofrecer

  Escenario: AC-08 - Consulta de reservas propias
    Dado un cliente con una reserva
    Cuando consulta sus reservas
    Entonces ve solo las suyas con fecha, hora, vehículo, paquete, lavador y QR
```

### HU-03: Estados y notificación en tiempo real

```gherkin
# language: es
Característica: HU-03 Seguimiento del lavado

  Escenario: AC-01 - Estado visible en tiempo real
    Dado un cliente con una atención activa
    Cuando el estado cambia en el servidor
    Entonces su pantalla muestra el nuevo estado sin recargar

  Escenario: AC-02 - Push al terminar
    Dado un cliente con push permitido y el lavador con conexión estable
    Cuando la atención pasa a "Listo para recoger"
    Entonces recibe el push en 5 segundos o menos (p99)

  Esquema del escenario: AC-03 - Respaldo por SMS
    Dado que el push está "<condicion>"
    Cuando la atención pasa a "Listo para recoger"
    Entonces el SMS "<sms>"

    Ejemplos:
      | condicion          | sms          |
      | entregado          | no se envía  |
      | sin permiso        | se envía     |
      | con error de envío | se envía     |

  Escenario: AC-04 - Privacidad de la atención
    Dado dos clientes con atenciones distintas
    Cuando uno intenta ver la atención del otro
    Entonces el sistema lo rechaza
```

### HU-04: Atención de lavados (lavador)

```gherkin
# language: es
Característica: HU-04 Avance del lavado

  Escenario: AC-01 - Atenciones propias
    Dado un lavador autenticado en una tablet reconocida
    Cuando abre sus atenciones
    Entonces ve solo las asignadas, con tipo de vehículo y paquete

  Esquema del escenario: AC-02 - Transiciones secuenciales
    Dado una atención en "<actual>"
    Cuando el lavador guarda "<nuevo>"
    Entonces el cambio es "<resultado>"

    Ejemplos:
      | actual             | nuevo              | resultado |
      | En espera          | En lavado          | aceptado  |
      | En lavado          | En secado          | aceptado  |
      | En secado          | Listo para recoger | aceptado  |
      | En espera          | En secado          | rechazado |
      | En secado          | En lavado          | rechazado |
      | Listo para recoger | Cerrado            | rechazado |

  Escenario: AC-03 - Confirmación con Guardar e idempotencia
    Cuando selecciona un estado y presiona "Guardar"
    Entonces se muestra "Se guardó correctamente" y el cambio se aplica una vez

  Escenario: AC-04 - Operación sin conexión
    Dado la tablet sin internet
    Cuando guarda un estado
    Entonces queda en caché y se sincroniza solo al volver la conexión
```

### HU-05: Ingreso y daños previos (checklist)

```gherkin
# language: es
Característica: HU-05 Ingreso del vehículo

  Esquema del escenario: AC-01 - Acceso por rol
    Cuando un usuario "<rol>" intenta abrir recepción
    Entonces el acceso es "<acceso>"

    Ejemplos:
      | rol           | acceso    |
      | recepcionista | permitido |
      | administrador | permitido |
      | cajero        | denegado  |
      | lavador       | denegado  |

  Esquema del escenario: AC-02 - Ventana de escaneo
    Dado una reserva a las 10:00
    Cuando se escanea el QR a las <hora>
    Entonces el ingreso es "<resultado>"

    Ejemplos:
      | hora  | resultado |
      | 09:44 | rechazado |
      | 09:45 | aceptado  |
      | 10:10 | aceptado  |
      | 10:11 | rechazado |

  Escenario: AC-03 - QR de un solo uso
    Dado un QR ya utilizado
    Cuando se escanea otra vez
    Entonces se muestra "QR no disponible" y no se crea otra atención

  Escenario: AC-03 - QR consumido al escanear
    Dado un QR escaneado cuyo ingreso no se guardó
    Cuando se escanea otra vez
    Entonces se muestra "QR no disponible" y no se realiza la atención

  Escenario: AC-03 - QR cancelado
    Dado el QR de una reserva cancelada
    Cuando se escanea
    Entonces se muestra "QR no disponible" y no se crea la atención

  Escenario: AC-04 - Placa obligatoria
    Cuando intenta continuar sin placa
    Entonces se muestra "Para continuar, debe ingresar placa del automóvil"

  Esquema del escenario: AC-05 - Fotos y nota
    Cuando guarda <fotos> fotos "<formato>" de <tamano> MB y una nota de <nota> caracteres
    Entonces el resultado es "<resultado>"

    Ejemplos:
      | fotos | formato | tamano | nota | resultado |
      | 0     | -       | 0      | 0    | aceptado con "Sin daños visibles" |
      | 3     | JPEG    | 10     | 100  | aceptado  |
      | 4     | JPEG    | 1      | 10   | rechazado |
      | 1     | GIF     | 1      | 10   | rechazado |
      | 1     | PNG     | 11     | 10   | rechazado |
      | 1     | PNG     | 1      | 101  | rechazado |

  Escenario: AC-06 - Evidencia inalterable
    Dado un ingreso guardado con fotos
    Cuando se intenta editar, eliminar o agregar una foto
    Entonces el sistema lo rechaza

  Escenario: AC-07 - El escaneo requiere conexión
    Dado la tablet sin internet
    Cuando intenta escanear un QR
    Entonces se muestra "No se encuentra conectado a una red" y no se inicia la atención

  Escenario: AC-07 - Ingreso sin conexión
    Dado un QR escaneado con conexión y la tablet que luego pierde internet
    Cuando guarda placa, fotos y nota
    Entonces se sincronizan solos al volver la conexión
```

### HU-06: Cálculo de tarifas y cobro

```gherkin
# language: es
Característica: HU-06 Cobro en efectivo

  Esquema del escenario: AC-01 - Tarifa automática
    Dado una atención de "<vehiculo>" con lavado "<paquete>"
    Cuando el cajero la abre
    Entonces se muestra S/ <total> sin descuentos

    Ejemplos:
      | vehiculo  | paquete  | total |
      | Sedán     | Básico   | 15.00 |
      | SUV       | Básico   | 20.00 |
      | Camioneta | Básico   | 25.00 |
      | Sedán     | Completo | 30.00 |
      | SUV       | Completo | 40.00 |
      | Camioneta | Completo | 50.00 |

  Esquema del escenario: AC-02 - Acceso a caja
    Cuando un usuario "<rol>" intenta cobrar
    Entonces el acceso es "<acceso>"

    Ejemplos:
      | rol           | acceso    |
      | cajero        | permitido |
      | administrador | permitido |
      | recepcionista | denegado  |
      | lavador       | denegado  |

  Esquema del escenario: AC-03 - Diálogo de total, recibido y vuelto
    Dado un total de S/ 15.00
    Cuando se recibe S/ <recibido>
    Entonces el resultado es "<resultado>"

    Ejemplos:
      | recibido | resultado          |
      | 14.90    | rechazado          |
      | 15.00    | vuelto S/ 0.00     |
      | 15.10    | vuelto S/ 0.10     |

  Escenario: AC-04 - Pago, boleta y cierre
    Dado una atención "Listo para recoger" en estado de pago "Pendiente"
    Cuando el cajero presiona "Pagar" y confirma
    Entonces queda "Pagado", se emite la boleta y la atención pasa a "Cerrado"

  Escenario: AC-05 - Pago único e irreversible
    Dado una atención pagada
    Cuando se intenta anular o volver a cobrar
    Entonces el sistema lo rechaza
```

### HU-07: Reporte de ingresos y comisiones

```gherkin
# language: es
Característica: HU-07 Reporte de ventas y comisiones

  Escenario: AC-01 - Solo administrador
    Dado un usuario que no es administrador
    Cuando intenta ver o invocar el reporte
    Entonces el sistema lo rechaza

  Esquema del escenario: AC-02 - Rango de fechas
    Cuando consulta del <inicio> al <fin>
    Entonces la consulta es "<resultado>"

    Ejemplos:
      | inicio     | fin        | resultado |
      | 2026-12-09 | 2026-12-09 | aceptada  |
      | 2026-12-08 | 2026-12-09 | aceptada  |
      | 2026-12-10 | 2026-12-09 | rechazada |

  Esquema del escenario: AC-03 - Comisión sobre el precio pagado
    Dado un pago de S/ <precio> por un "<vehiculo>"
    Entonces la comisión del lavador asignado es S/ <comision>

    Ejemplos:
      | vehiculo  | precio | comision |
      | Sedán     | 15.00  | 1.50     |
      | Sedán     | 30.00  | 3.00     |
      | SUV       | 20.00  | 2.40     |
      | SUV       | 40.00  | 4.80     |
      | Camioneta | 25.00  | 3.75     |
      | Camioneta | 50.00  | 7.50     |

  Escenario: AC-04 - Contenido del reporte
    Cuando se genera el reporte
    Entonces muestra totales en efectivo, por paquete, por lavador (activos e inactivos), por día y hora de corte

  Escenario: AC-05 - Tiempo de generación
    Cuando se genera el reporte
    Entonces responde en menos de 5 segundos (p99)
```

### HU-08: Alta y bajas de usuarios y roles

```gherkin
# language: es
Característica: HU-08 Usuarios y roles

  Escenario: AC-01 - Alta de trabajador
    Dado un administrador autenticado y un documento no registrado
    Cuando completa los datos, asigna un único rol y presiona "Registrar"
    Entonces el usuario queda "Activo" y recibe sus accesos por correo

  Escenario: AC-02 - Documento único
    Dado un trabajador ya registrado
    Cuando se registra otra vez su documento
    Entonces se muestra "Usuario se encuentra registrado"

  Escenario: AC-03 - Solo administrador
    Dado un usuario con otro rol
    Cuando intenta acceder a "Usuarios"
    Entonces el sistema lo rechaza

  Escenario: AC-04 - Cambio de clave en el primer ingreso
    Dado un trabajador con clave temporal de 8 caracteres
    Cuando ingresa y guarda una contraseña de 6 a 8 con letra, número y especial
    Entonces se muestra "Contraseña actualizada"

  Escenario: AC-05 - Clave olvidada
    Dado un trabajador que olvidó su contraseña
    Cuando el administrador la restablece
    Entonces recibe una clave temporal y no existe autorrecuperación

  Esquema del escenario: AC-06 - Mínimo de administradores
    Dado <activos> administradores activos
    Cuando se da de baja a uno
    Entonces la baja es "<resultado>"

    Ejemplos:
      | activos | resultado |
      | 3       | aceptada  |
      | 2       | rechazada |

  Escenario: AC-07 - Baja y reactivación
    Cuando el administrador cambia un usuario a "Inactivo"
    Entonces sus sesiones se revocan al instante y puede volver a "Activo"
    Y al reactivarlo se emite una clave temporal y la anterior deja de funcionar

  Esquema del escenario: AC-08 - Reservas de un lavador dado de baja
    Dado un lavador con una reserva futura y <libres> lavadores libres
    Cuando se le da de baja
    Entonces la reserva queda "<estado>" y el cliente recibe push y SMS "<mensaje>"

    Ejemplos:
      | libres | estado     | mensaje |
      | 1      | reasignada | Tu reserva fue reasignada a otro lavador. |
      | 0      | cancelada  | Tu reserva fue cancelada por falta de lavador disponible. |

  # La baja rechazada muestra "Lavador con asignación en curso y/o pendiente"
  Esquema del escenario: AC-08 - Baja según autos pendientes
    Dado un lavador con una atención "<estado>"
    Cuando el administrador intenta darlo de baja
    Entonces la baja es "<resultado>"

    Ejemplos:
      | estado             | resultado |
      | En espera          | rechazada |
      | En lavado          | rechazada |
      | En secado          | rechazada |
      | Listo para recoger | aceptada  |
```

## 3. Matriz de casos de prueba funcionales

### HU-01: Registro seguro e inicio de sesión

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-001 | HU-01 / AC-01 | Registrar un cliente nuevo con DNI | Positivo | Flujo E2E | DNI 45678912 y correo ana.perez@dominio.com sin registrar | 1. Abrir "Crear cuenta". 2. Completar el formulario. 3. Presionar "Registrar". | DNI 45678912; Ana; Pérez Soto; celular 987654321; ana.perez@dominio.com; clave Lava@202 | HTTP 201; mensaje "Registro exitoso"; 1 cuenta creada |
| TC-002 | HU-01 / AC-02 | Aceptar CE en sus longitudes límite | Límite | BVA | CE y correos sin registrar | 1. Registrar con CE de 9. 2. Registrar otra cuenta con CE de 12. | CE 001234567 (ce9@dominio.com) y CE 001234567890 (ce12@dominio.com); clave Lava@202 | HTTP 201 en ambos |
| TC-003 | HU-01 / AC-02 | Rechazar documentos fuera de longitud | Límite | BVA | Formulario "Crear cuenta" abierto | 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración. | [1] DNI 4567891; [2] DNI 456789123; [3] CE 00123456; [4] CE 0012345678901 | [1] a [4]: HTTP 422; no se crea cuenta |
| TC-004 | HU-01 / AC-03 | Aceptar contraseña de 6 y de 8 caracteres | Límite | BVA | Documentos y correos sin registrar | 1. Registrar con la primera clave. 2. Registrar otra cuenta con la segunda. | [1] DNI 45678001; clave6@dominio.com; clave Lav@26. [2] DNI 45678002; clave8@dominio.com; clave Lava@202 | HTTP 201 y "Registro exitoso" en ambos |
| TC-005 | HU-01 / AC-03 | Rechazar contraseña de 5 y de 9 caracteres | Límite | BVA | Formulario "Crear cuenta" abierto | 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración. | [1] La@26 (5 caracteres); [2] Lava@2026 (9) | [1] y [2]: HTTP 422; "Contraseña no cumple formato" |
| TC-006 | HU-01 / AC-03 | Rechazar contraseña sin letra, número o carácter especial | Negativo | EP | Formulario "Crear cuenta" abierto | 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración. | [1] 1234@567 (sin letra); [2] Lava@abc (sin número); [3] Lava2026 (sin carácter especial) | [1] a [3]: HTTP 422; "Contraseña no cumple formato" |
| TC-007 | HU-01 / AC-04 | Rechazar celular o correo con formato inválido | Negativo | EP | DNI 45678912 sin registrar | 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración. | [1] celular 887654321; [2] celular 98765432; [3] celular 9876543210; [4] correo ana.perez@ | [1] a [4]: HTTP 422; el campo queda señalado; no se crea cuenta |
| TC-008 | HU-01 / AC-05 | Rechazar documento ya registrado | Negativo | EP | Existe cliente con DNI 45678912 | 1. Registrar otra cuenta con ese DNI. | DNI 45678912; correo otro@dominio.com | HTTP 409; "Usuario se encuentra registrado" |
| TC-009 | HU-01 / AC-05 | Rechazar correo ya registrado en otro documento | Negativo | EP | Existe cliente con ana.perez@dominio.com | 1. Registrar otra cuenta con ese correo. | DNI 71234567; ana.perez@dominio.com | HTTP 409; no se crea cuenta; "Usuario se encuentra registrado" |
| TC-010 | HU-01 / AC-06 | Crear una sola cuenta ante doble toque | Negativo | Flujo E2E | DNI 45678912 sin registrar | 1. Completar el formulario. 2. Presionar "Registrar" 2 veces en menos de 1 s. | Misma idempotency_key; DNI 45678912 | 1 sola cuenta; ambas peticiones devuelven el resultado de la primera |
| TC-011 | HU-01 / AC-07 | Iniciar sesión con credenciales correctas | Positivo | EP | Cliente DNI 45678912 con clave Lava@202 | 1. Elegir DNI. 2. Ingresar número y clave. 3. Iniciar sesión. | DNI 45678912; Lava@202 | HTTP 200; ingresa sin pedir segundo factor |
| TC-012 | HU-01 / AC-07 | Rechazar contraseña incorrecta | Negativo | EP | Cliente DNI 45678912 con clave Lava@202 | 1. Ingresar número y clave errada. 2. Iniciar sesión. | DNI 45678912; Lava@999 | HTTP 401; no inicia sesión; el mensaje no indica qué dato falló |
| TC-013 | HU-01 / AC-08 | Responder igual con correo registrado y no registrado | Positivo | Tabla de Decisión | Solo ana.perez@dominio.com está registrado | 1. Solicitar recuperación con cada correo. | ana.perez@dominio.com; nadie@dominio.com | Mismo HTTP 202 y "Si el correo está registrado, recibirás un enlace"; solo se envía al registrado |
| TC-014 | HU-01 / AC-09 | Validar vigencia del enlace de recuperación | Límite | BVA | Clientes DNI 45678912 y 45678002 con clave Lava@202; un enlace sin usar para cada uno; reloj del servidor fijo en 14:59 desde la emisión para el primero y en 15:01 para el segundo | 1. Abrir cada enlace. 2. Guardar clave nueva. 3. En cada cuenta, iniciar sesión con la clave anterior y con la nueva. | Nueva clave Auto#27 | 14:59: HTTP 200, la clave nueva funciona y la anterior da HTTP 401; 15:01: HTTP 410 "Enlace caducado y/o utilizado" y la clave anterior sigue vigente |
| TC-015 | HU-01 / AC-09 | Rechazar enlace ya utilizado | Negativo | EP | Enlace usado hace 2 minutos | 1. Abrir el mismo enlace otra vez. | Nueva clave Auto#28 | HTTP 410; "Enlace caducado y/o utilizado"; la clave no cambia |
| TC-102 | HU-01 / AC-01 | No exponer contraseñas en texto plano | Negativo | EP | Acceso de QA a la base de datos y a los logs del entorno de pruebas | 1. Registrar un cliente e iniciar sesión. 2. Revisar la respuesta de la API, la base de datos y los logs. | DNI 45678912; clave Lava@202 | La clave se guarda con hash; "Lava@202" no aparece en respuestas, base de datos ni logs |
| TC-113 | HU-01 / AC-09 | Aceptar el enlace a los 15 minutos exactos | Límite | BVA | Enlace sin usar; reloj del servidor fijo en 15:00 exactos desde la emisión mientras se abre y se guarda | 1. Abrir el enlace. 2. Guardar clave nueva. | Nueva clave Auto#29 | HTTP 200; la contraseña se actualiza |
| TC-117 | HU-01 / AC-05 | Crear una sola cuenta ante registros simultáneos | Negativo | Flujo E2E | DNI 45678099 sin registrar; 2 dispositivos con el formulario completo | 1. Presionar "Registrar" en ambos a la vez. 2. Contar las cuentas. | DNI 45678099 en ambos; correos uno@dominio.com y dos@dominio.com; idempotency_key distintas | Una HTTP 201 y otra HTTP 409 "Usuario se encuentra registrado"; existe 1 sola cuenta |
| TC-119 | HU-01 / AC-09 | Rechazar contraseña fuera de política al recuperar | Negativo | EP | Cliente DNI 45678912 con clave Lava@202; un enlace vigente sin usar por iteración | 1. Ejecutar una iteración independiente por cada dato. 2. Registrar el veredicto de cada iteración. 3. Iniciar sesión con la clave anterior. | [1] La@26 (5); [2] Lava@2026 (9); [3] Lava2026 (sin especial) | [1] a [3]: HTTP 422 "Contraseña no cumple formato"; la clave anterior sigue vigente |

### HU-02: Gestión de reservas y control de capacidad

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-016 | HU-02 / AC-01 | Crear reserva y obtener QR | Positivo | Flujo E2E | Cliente autenticado; franja 2026-12-15 10:00 libre; lavador Juan Quispe activo | 1. Elegir fecha y franja. 2. Elegir vehículo, paquete y lavador. 3. Confirmar. | Sedán; Completo; Juan Quispe | HTTP 201; reserva asignada a Juan Quispe; 1 QR; quedan 2 cupos |
| TC-017 | HU-02 / AC-01 | Rechazar tipo de vehículo no permitido | Negativo | EP | Cliente autenticado; franja libre | 1. Enviar la reserva por API con otro tipo. | vehiculo=moto | HTTP 422; no se crea reserva ni QR |
| TC-018 | HU-02 / AC-02 | Ofrecer solo franjas dentro del horario | Límite | BVA | Cliente autenticado; hoy 2026-12-14 | 1. Abrir horarios del 2026-12-15. 2. Enviar por API las horas no ofrecidas. | 08:00, 09:00, 10:00, 11:00, 12:00, 13:00, 14:00, 15:00, 16:00, 17:00, 18:00 | Se ofrecen exactamente 09:00, 10:00, 11:00, 12:00, 15:00, 16:00 y 17:00; 08:00, 13:00, 14:00 y 18:00 no se ofrecen y por API dan HTTP 422 |
| TC-019 | HU-02 / AC-03 | Aceptar la tercera reserva de una franja | Límite | BVA | Franja 2026-12-15 10:00 con 2 reservas; lavador Luis Rojas libre | 1. Reservar con Luis Rojas. 2. Confirmar. | SUV; Básico | HTTP 201; la franja queda sin cupos |
| TC-020 | HU-02 / AC-03 | Rechazar la cuarta reserva de una franja | Límite | BVA | Franja 2026-12-15 10:00 con 3 reservas (Juan Quispe, Luis Rojas y Pedro Díaz); cuarto lavador activo y libre, Mario Torres | 1. Enviar por API una reserva a esa franja con Mario Torres. 2. Abrir la franja en la app. | SUV; Básico; Mario Torres | HTTP 409 SLOT_FULL; no se crea reserva; la app permite elegir otra fecha |
| TC-021 | HU-02 / AC-03 | Rechazar la tercera reserva diaria del cliente | Límite | BVA | Cliente con 2 reservas el 2026-12-15; franja 16:00 libre | 1. Intentar una tercera reserva ese día. | Sedán; Básico; 16:00 | HTTP 409 DAILY_LIMIT_REACHED |
| TC-022 | HU-02 / AC-03 | Permitir dos reservas en la misma hora | Positivo | Tabla de Decisión | Cliente sin reservas; franja 11:00 libre | 1. Reservar 11:00 con Juan Quispe. 2. Reservar 11:00 con Luis Rojas. | Sedán Básico y Camioneta Completo | Ambas HTTP 201 con QR distintos |
| TC-023 | HU-02 / AC-03 | Vender una sola vez el último cupo | Negativo | Flujo E2E | Franja 10:00 con 2 reservas; solo Pedro Díaz libre; clientes A y B autenticados | 1. A y B confirman con Pedro Díaz a la vez. 2. Contar las reservas de la franja. | 2 peticiones simultáneas | Una HTTP 201 y otra HTTP 409 (SLOT_FULL o WASHER_NOT_AVAILABLE); la franja queda con 3 |
| TC-024 | HU-02 / AC-04 | Impedir elegir un lavador ocupado | Negativo | EP | Juan Quispe con reserva 2026-12-15 10:00 | 1. Abrir la lista de lavadores de esa franja. 2. Forzar su ID por API. | washer=Juan Quispe | No seleccionable en la app; por API HTTP 409 WASHER_NOT_AVAILABLE |
| TC-025 | HU-02 / AC-04 | Exigir la selección de lavador | Negativo | EP | Franja libre con lavadores activos | 1. Confirmar sin elegir lavador. | Sedán; Básico; washer vacío | HTTP 422 WASHER_REQUIRED; sin QR |
| TC-026 | HU-02 / AC-04 | Asignar un lavador una sola vez ante concurrencia | Negativo | Flujo E2E | Juan Quispe libre 10:00; clientes A y B | 1. A y B confirman a Juan Quispe a la vez. | 2 peticiones simultáneas | Una HTTP 201 y otra HTTP 409; 1 sola asignación |
| TC-027 | HU-02 / AC-05 | Modificar justo 2 horas antes | Límite | BVA | Reserva 2026-12-15 15:00; hora 13:00 | 1. Cambiar paquete. 2. Guardar. | Básico a Completo | HTTP 200; reserva actualizada |
| TC-028 | HU-02 / AC-05 | Rechazar modificación y cancelación tardías | Límite | BVA | Reserva 2026-12-15 15:00; hora 13:01 | 1. Intentar modificar. 2. Intentar cancelar. | Paquete Completo | HTTP 422 en ambas; reserva y QR sin cambios |
| TC-029 | HU-02 / AC-06 | Invalidar el QR anterior al modificar | Positivo | Tabla de Decisión | Reserva 2026-12-15 10:00 con QR Q1; reloj en 07:00 | 1. Modificar la franja. 2. Adelantar el reloj a las 10:00, dentro de la ventana original. 3. Escanear Q1 en recepción. 4. Adelantar el reloj a las 16:00 y escanear Q2. | Nueva franja 16:00 | Se genera QR Q2; Q1 da HTTP 422 QR_REVOKED, no un error de ventana, con "QR no disponible" y sin crear atención; Q2 da HTTP 200 y se acepta el ingreso |
| TC-030 | HU-02 / AC-06 | Invalidar el QR al cancelar | Positivo | Tabla de Decisión | Franja 2026-12-15 10:00 llena (3 reservas); una es del cliente A con Juan Quispe y QR Q1; cliente B autenticado; reloj en 07:00 | 1. A cancela. 2. B reserva esa franja con Juan Quispe. 3. Adelantar el reloj a las 10:00, dentro de la ventana original. 4. Escanear Q1. | Reserva del 2026-12-15 10:00 | Cancelación HTTP 200 sin QR nuevo; la reserva de B da HTTP 201; Q1 da HTTP 422 QR_REVOKED, no un error de ventana; mensaje "QR no disponible" |
| TC-031 | HU-02 / AC-07 | Marcar inasistencia después de 10 minutos | Límite | BVA | Reserva 10:00 con Juan Quispe sin escaneo; es la única de la franja; acceso de QA a la base de datos | 1. Fijar el reloj en 10:11. 2. Consultar la reserva. 3. Consultar en la base de datos la ocupación de la franja. 4. Enviar por API una reserva a esa franja con Juan Quispe. | Hora 10:11 | Estado "No asistió"; la franja sigue con 1 cupo ocupado (no se libera); la reserva por API da HTTP 422 y no se crea |
| TC-033 | HU-02 / AC-08 | Impedir consultar reservas de otro cliente | Negativo | EP | Clientes A y B; B tiene la reserva R-200 | 1. Con la sesión de A pedir la reserva de B. | GET de la reserva R-200 | HTTP 403 o 404; sin datos de B |
| TC-034 | HU-02 / AC-01 | Exigir sesión para reservar | Negativo | EP | Sin sesión iniciada | 1. Enviar la petición de reserva sin token. | Sedán; Básico; 2026-12-15 10:00 | HTTP 401; no se crea reserva |
| TC-098 | HU-02 / AC-03 | Respetar el límite diario ante reservas simultáneas | Negativo | Flujo E2E | Cliente con 1 reserva el 2026-12-15 y sesión en 2 dispositivos | 1. Confirmar a la vez una reserva desde cada dispositivo. 2. Consultar las reservas del día. | 16:00 y 17:00 del 2026-12-15 | Una HTTP 201 y otra HTTP 409 DAILY_LIMIT_REACHED; el cliente queda con 2 reservas |
| TC-099 | HU-02 / AC-01 | Crear una sola reserva ante doble toque o reintento | Negativo | Flujo E2E | Cliente autenticado; franja 10:00 libre | 1. Confirmar 2 veces seguidas. 2. Reintentar la misma petición. | Misma idempotency_key; Sedán; Básico; Juan Quispe | 1 sola reserva y 1 QR; los reintentos devuelven la primera respuesta |
| TC-103 | HU-02 / AC-05 | Cancelar justo 2 horas antes | Límite | BVA | Reserva 2026-12-15 15:00 con QR Q1; hora 13:00 | 1. Cancelar la reserva. 2. Adelantar el reloj a las 15:00 y escanear Q1. | Hora 13:00 | HTTP 200; reserva cancelada; al escanear Q1 se muestra "QR no disponible" y no se crea atención |
| TC-110 | HU-02 / AC-08 | Consultar las reservas propias | Positivo | EP | Cliente A con 2 reservas; cliente B con 1 | 1. Iniciar sesión como A. 2. Abrir sus reservas. | Cliente A | Ve solo sus 2 reservas con fecha, hora, vehículo, paquete, lavador y QR |
| TC-114 | HU-02 / AC-05 | Impedir modificar o cancelar la reserva de otro cliente | Negativo | EP | Clientes A y B; B tiene la reserva R-200 del 2026-12-15 10:00 con QR Q1; reloj en 07:00 | 1. Con la sesión de A enviar la modificación de R-200. 2. Con la sesión de A enviar su cancelación. 3. Consultar R-200 como B. | PUT y DELETE sobre R-200; paquete Completo | HTTP 403 o 404 en ambas; R-200 y Q1 sin cambios y vigentes |
| TC-115 | HU-02 / AC-04 | Rechazar modificación a franja llena o lavador ocupado | Negativo | Tabla de Decisión | Cliente con reserva 2026-12-15 10:00 y QR Q1; franja 11:00 con 3 reservas; franja 12:00 con Juan Quispe ocupado; reloj en 07:00 | 1. Modificar a las 11:00. 2. Modificar a las 12:00 con Juan Quispe. 3. Consultar la reserva. | [1] 11:00; [2] 12:00 con Juan Quispe | [1] HTTP 409 SLOT_FULL; [2] HTTP 409 WASHER_NOT_AVAILABLE; la reserva original y Q1 siguen vigentes |
| TC-116 | HU-02 / AC-03 | Rechazar mover una reserva a una fecha con el límite diario | Límite | BVA | Cliente con 1 reserva el 2026-12-15 10:00 (QR Q1) y 2 reservas el 2026-12-16; franja 2026-12-16 16:00 libre | 1. Modificar la reserva del 15 a la nueva fecha. 2. Consultar las reservas. | 2026-12-16 16:00 | HTTP 409 DAILY_LIMIT_REACHED; quedan 2 reservas el 16 y la del 15 con Q1 sin cambios |
| TC-118 | HU-02 / AC-04 | No ofrecer un lavador inactivo | Negativo | EP | Juan Quispe en estado "Inactivo"; franja 2026-12-15 10:00 libre | 1. Abrir la lista de lavadores de la franja. 2. Forzar su ID por API. | washer=Juan Quispe | No aparece en la app; por API HTTP 409 WASHER_NOT_AVAILABLE; no se crea reserva |

### HU-03: Estados y notificación en tiempo real

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-035 | HU-03 / AC-01 | Reflejar cada estado en la app del cliente | Positivo | Flujo E2E | Cliente con atención "En espera" y la pantalla abierta | 1. Avanzar en la tablet por cada estado. 2. Cobrar en caja. 3. Observar la app. | En lavado, En secado, Listo para recoger, Cerrado | Cada estado aparece sin recargar en 5 s o menos desde que se guarda; no se muestran estados técnicos |
| TC-036 | HU-03 / AC-02 | Entregar push dentro del SLA | Límite | BVA | Push permitido; red estable; entorno de carga | 1. Generar 1000 cambios a "Listo para recoger". 2. Medir del guardado a la aceptación del proveedor. | 1000 atenciones | p99 menor o igual a 5.000 s |
| TC-037 | HU-03 / AC-03 | Enviar SMS si el push no está permitido | Negativo | Tabla de Decisión | Permiso push denegado; celular 987654321 | 1. Guardar "Listo para recoger". | Celular 987654321 | No hay push; llega 1 SMS |
| TC-038 | HU-03 / AC-03 | Enviar SMS si falla el proveedor de push | Negativo | Tabla de Decisión | Push permitido; proveedor simulado con error | 1. Guardar "Listo para recoger". | Proveedor push responde HTTP 503 | Llega 1 SMS; espera máxima de 30 s |
| TC-039 | HU-03 / AC-03 | No duplicar el aviso ante reprocesos | Negativo | Flujo E2E | Push permitido; atención "En secado" | 1. Procesar 2 veces el evento de finalización. | Mismo ID de evento | El cliente recibe exactamente 1 aviso |
| TC-040 | HU-03 / AC-04 | Impedir ver la atención de otro cliente | Negativo | EP | Clientes A y B; B tiene la atención AT-200 | 1. Con la sesión de A consultar AT-200. | GET de la atención AT-200 | HTTP 403 o 404; sin datos |
| TC-104 | HU-03 / AC-03 | No enviar SMS si el push se entrega | Positivo | Tabla de Decisión | Push permitido; proveedor operativo; atención "En secado" | 1. Guardar "Listo para recoger". 2. Esperar 60 s. | Celular 987654321 | 1 push de finalización y 0 SMS |
| TC-105 | HU-03 / AC-03 | Enviar SMS si el push no responde | Negativo | Tabla de Decisión | Push permitido; proveedor simulado sin respuesta | 1. Guardar "Listo para recoger". 2. Medir el envío del SMS. | Espera de 30 s | 1 SMS entre 30 y 35 s desde el guardado, sin respuesta del push |
| TC-120 | HU-03 / AC-03 | No duplicar el aviso si el push responde tarde | Negativo | Tabla de Decisión | Push permitido; proveedor simulado que responde con éxito a los 35 s; atención "En secado" | 1. Guardar "Listo para recoger". 2. Esperar 60 s. 3. Contar los avisos recibidos. | Respuesta del push a los 35 s | El cliente recibe un solo aviso, el SMS; el push tardío no se entrega |

### HU-04: Atención de lavados (lavador)

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-041 | HU-04 / AC-01 | Mostrar solo las atenciones asignadas | Positivo | EP | Lavador Juan Quispe con 1 atención (SUV, Completo); Luis Rojas con otra (Sedán, Básico); tablet reconocida | 1. Iniciar sesión como Juan Quispe. 2. Abrir atenciones. | Usuario 40112233 | Ve 1 atención con "SUV" y "Completo"; no ve la de Luis Rojas |
| TC-042 | HU-04 / AC-01 | Bloquear el ingreso desde un dispositivo no reconocido | Negativo | EP | Lavador activo; equipo no registrado | 1. Intentar iniciar sesión. | Usuario 40112233 | HTTP 403; no accede |
| TC-043 | HU-04 / AC-02 | Avanzar en la secuencia completa | Positivo | Flujo E2E | Atención asignada "En espera" | 1. Guardar "En lavado". 2. Guardar "En secado". 3. Guardar "Listo para recoger". | 3 cambios | HTTP 200 en cada uno; "Se guardó correctamente" |
| TC-044 | HU-04 / AC-02 | Rechazar saltos, retrocesos y cierre manual | Negativo | Tabla de Decisión | Una atención por cada estado de origen | 1. Enviar cada transición por API. | En espera a En secado; En lavado a Listo para recoger; En secado a En lavado; Listo para recoger a Cerrado; Cerrado a En lavado; No asistió a En lavado | Saltos y retrocesos: HTTP 409; marcar Cerrado: HTTP 403; salir de Cerrado o No asistió: HTTP 409; estado sin cambios |
| TC-045 | HU-04 / AC-02 | Impedir modificar atención ajena | Negativo | EP | Atención AT-200 asignada a Luis Rojas | 1. Como Juan Quispe cambiar AT-200. | Estado En lavado | HTTP 403; sin cambios |
| TC-046 | HU-04 / AC-03 | No persistir un estado sin Guardar | Negativo | EP | Atención "En espera" | 1. Seleccionar "En lavado". 2. Salir sin guardar. 3. Reabrir. | En lavado sin guardar | Sigue "En espera" |
| TC-047 | HU-04 / AC-03 | Aplicar una vez el doble toque en Guardar | Negativo | Flujo E2E | Atención "En espera" | 1. Presionar "Guardar" 2 veces seguidas. | Misma idempotency_key; En lavado | 1 solo cambio registrado |
| TC-048 | HU-04 / AC-04 | Sincronizar estados guardados sin conexión | Positivo | Flujo E2E | Atención "En espera"; tablet sin red | 1. Guardar "En lavado" y luego "En secado". 2. Cerrar y reabrir la app. 3. Restablecer red. | 2 cambios en cola | Se aplican en orden; el servidor queda en "En secado"; ninguno se pierde |

### HU-05: Ingreso y daños previos (checklist)

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-049 | HU-05 / AC-01 | Denegar recepción a cajero y lavador | Negativo | Tabla de Decisión | Usuarios cajero y lavador activos; tablet reconocida | 1. Iniciar sesión. 2. Abrir o invocar recepción. | Rol Cajero; rol Lavador | Opción no visible; API HTTP 403 |
| TC-050 | HU-05 / AC-02 | Registrar el ingreso con evidencia | Positivo | Flujo E2E | Reserva 10:00; hora 09:55; recepcionista autenticado | 1. Escanear QR. 2. Ingresar placa y nota. 3. Adjuntar fotos. 4. Guardar. | ABC-123; nota "Rayón puerta izquierda"; 2 fotos JPEG de 2 MB | HTTP 201; atención "En espera" |
| TC-051 | HU-05 / AC-02 | Aceptar escaneo en los bordes de la ventana | Límite | BVA | Dos reservas de las 10:00 sin escanear | 1. Escanear una a las 09:45 y otra a las 10:10. | 09:45; 10:10 | HTTP 200 en ambas |
| TC-052 | HU-05 / AC-02 | Rechazar escaneo fuera de la ventana | Límite | BVA | Reservas de las 10:00 sin escanear | 1. Escanear a las 09:44. 2. Escanear otra a las 10:11. | 09:44; 10:11 | HTTP 422; no se crea atención |
| TC-053 | HU-05 / AC-03 | Rechazar QR reutilizado | Negativo | EP | QR que ya inició una atención | 1. Escanear otra vez. | Mismo QR | HTTP 409 QR_ALREADY_USED; mensaje "QR no disponible" |
| TC-054 | HU-05 / AC-03 | Crear una atención ante escaneo en dos tablets | Negativo | Flujo E2E | QR válido sin usar; 2 tablets reconocidas | 1. Escanear a la vez. | 2 peticiones simultáneas | 1 HTTP 200 y 1 HTTP 409 con "QR no disponible"; 1 atención |
| TC-055 | HU-05 / AC-04 | Exigir la placa | Negativo | EP | QR escaneado | 1. Dejar la placa vacía. 2. Continuar. | Placa vacía | "Para continuar, debe ingresar placa del automóvil"; no avanza |
| TC-056 | HU-05 / AC-04 | Validar longitud y formato de la placa | Límite | BVA | QR escaneado | 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración. | [1] ABC-12; [2] ABC-1234; [3] ABC123; [4] AB#-123; [5] ABC-123 | [1] a [4]: HTTP 422; [5]: se acepta |
| TC-057 | HU-05 / AC-05 | Aceptar ingreso sin fotos ni nota | Límite | BVA | QR escaneado; placa ABC-123 | 1. Guardar sin adjuntos. | 0 fotos; nota vacía | HTTP 201; marcado "Sin daños visibles" |
| TC-058 | HU-05 / AC-05 | Aceptar los máximos de fotos y nota | Límite | BVA | QR escaneado; placa ABC-123 | 1. Adjuntar 3 fotos. 2. Escribir nota. 3. Guardar. | 3 PNG de 10485760 bytes; nota de 100 caracteres "A" | HTTP 201 |
| TC-059 | HU-05 / AC-05 | Rechazar cantidad o nota excedida | Límite | BVA | QR escaneado; placa ABC-123 | 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración. | [1] 4 JPEG de 1 MB; [2] nota de 101 caracteres "A" | [1] y [2]: HTTP 422 |
| TC-060 | HU-05 / AC-05 | Rechazar formato o peso no permitido | Negativo | EP | QR escaneado; placa ABC-123 | 1. Adjuntar cada archivo. | danio.gif de 1 MB; danio.png de 10485761 bytes | GIF: HTTP 415; pesado: HTTP 413 |
| TC-061 | HU-05 / AC-06 | Impedir alterar fotografías guardadas | Negativo | EP | Ingreso AT-100 guardado con 1 foto | 1. Enviar editar, eliminar y agregar por API. | PUT, DELETE y POST sobre las fotos de AT-100 | HTTP 403 o 405; la foto original se conserva |
| TC-062 | HU-05 / AC-07 | Sincronizar el ingreso guardado sin conexión | Positivo | Flujo E2E | QR escaneado con conexión; luego la tablet pierde la red | 1. Guardar placa, nota y 3 fotos. 2. Reiniciar la app. 3. Restablecer red. | ABC-123; 3 JPEG de 5 MB | 1 atención en servidor con placa, nota, 3 fotos y estado "En espera" |
| TC-032 | HU-05 / AC-07 | Impedir el escaneo sin conexión | Negativo | Flujo E2E | Reserva 10:00; tablet sin red | 1. Intentar escanear a las 10:05. 2. Restablecer red. 3. Escanear a las 10:08. | Escaneos 10:05 (sin red) y 10:08 (con red) | Sin red se muestra "No se encuentra conectado a una red" y no se encola ninguna atención; a las 10:08 se acepta y queda "En espera" |
| TC-106 | HU-05 / AC-07 | Crear una sola atención ante doble Guardar sin conexión | Negativo | Flujo E2E | QR escaneado con conexión; luego la tablet pierde la red | 1. Presionar "Guardar" 2 veces. 2. Restablecer red. | ABC-123; 1 JPEG de 2 MB | 1 sola atención en el servidor con su foto |
| TC-107 | HU-05 / AC-03 | Rechazar el reescaneo tras un ingreso abandonado | Negativo | EP | 2 tablets reconocidas con conexión; reserva 10:00 con QR Q1 sin usar; reloj en 10:00 | 1. Escanear Q1. 2. Cerrar la app sin guardar el ingreso. 3. Reescanear Q1 en la misma tablet y en la otra. | Q1 | El QR quedó consumido en el primer escaneo: ambos reescaneos muestran "QR no disponible" y no se realiza la atención |
| TC-109 | HU-05 / AC-01 | Permitir recepción y caja al administrador | Positivo | Tabla de Decisión | Administrador en tablet reconocida; una reserva en ventana y una atención "Listo para recoger" | 1. Registrar el ingreso. 2. Cobrar la atención. | ABC-123; Sedán Básico; recibido 15.00 | Acceso permitido en ambos módulos; HTTP 201 en ingreso y pago |

### HU-06: Cálculo de tarifas y cobro

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-063 | HU-06 / AC-01 | Calcular las 6 tarifas | Positivo | Tabla de Decisión | 6 atenciones "Listo para recoger", una por combinación | 1. Abrir cada atención en caja. | Sedán, SUV, Camioneta x Básico, Completo | 15.00, 20.00, 25.00, 30.00, 40.00 y 50.00; sin campo de cupón |
| TC-064 | HU-06 / AC-01 | Ignorar un monto alterado por el cliente | Negativo | EP | SUV Completo "Listo para recoger" | 1. Enviar el pago por API con total modificado. | total=1.00; recibido=40.00 | HTTP 422 y sigue "Pendiente", o HTTP 201 con total 40.00 y vuelto 0.00; nunca se registra un pago de 1.00 |
| TC-065 | HU-06 / AC-02 | Denegar caja a roles no autorizados | Negativo | Tabla de Decisión | Usuarios recepcionista y lavador activos | 1. Invocar el cobro con cada rol. | Atención Sedán Básico | HTTP 403; sin pago |
| TC-066 | HU-06 / AC-03 | Cobrar con monto exacto | Límite | BVA | Sedán Básico "Listo para recoger" | 1. Ingresar recibido. 2. Confirmar. | Recibido 15.00 | Total 15.00; vuelto 0.00; HTTP 201 |
| TC-067 | HU-06 / AC-03 | Calcular el vuelto | Positivo | EP | SUV Completo "Listo para recoger" | 1. Ingresar recibido. 2. Confirmar. | Recibido 50.00 | Total 40.00; recibido 50.00; vuelto 10.00 |
| TC-068 | HU-06 / AC-03 | Rechazar efectivo insuficiente | Límite | BVA | Sedán Básico "Listo para recoger" | 1. Ingresar recibido. 2. Confirmar. | Recibido 14.90 | HTTP 422; sigue "Pendiente" |
| TC-069 | HU-06 / AC-04 | Registrar pago, emitir boleta y cerrar | Positivo | Flujo E2E | Camioneta Completo "Listo para recoger"; cliente sin push | 1. Presionar "Pagar". 2. Confirmar el diálogo. | Recibido 50.00 | "Pagado"; 1 boleta; atención "Cerrado" |
| TC-070 | HU-06 / AC-04 | Rechazar cobro antes de terminar el lavado | Negativo | EP | Atención "En secado" | 1. Intentar pagar. | Recibido 20.00 | HTTP 409; sigue "Pendiente" |
| TC-071 | HU-06 / AC-05 | Registrar un solo pago ante concurrencia | Negativo | Flujo E2E | Atención "Listo para recoger"; 2 tablets de caja | 1. Confirmar el pago a la vez. 2. Repetir un toque. | 2 peticiones simultáneas | 1 pago y 1 boleta; la otra recibe HTTP 409 |
| TC-072 | HU-06 / AC-05 | Impedir anular o editar un pago | Negativo | EP | Pago PG-100 en "Pagado" | 1. Enviar anulación y edición por API como administrador. | DELETE y PUT sobre PG-100 | HTTP 403 o 405; pago intacto |
| TC-100 | HU-06 / AC-04 | Completar el flujo de la reserva al reporte | Positivo | Flujo E2E | Cliente, recepcionista, lavador, cajero y administrador activos; sin otros pagos el 2026-12-15 | 1. Reservar. 2. Escanear a las 09:55 y registrar el ingreso. 3. Avanzar los estados. 4. Cobrar. 5. Generar el reporte. | SUV; Completo; Juan Quispe; ABC-123; recibido 50.00 | Atención "Cerrado"; vuelto 10.00; 1 boleta; reporte con ventas 40.00 y comisión de Juan 4.80 |
| TC-111 | HU-06 / AC-03 | Calcular el vuelto en el borde superior | Límite | BVA | Sedán Básico "Listo para recoger" | 1. Ingresar recibido. 2. Confirmar. | Recibido 15.10 | HTTP 201; total 15.00; vuelto 0.10 |

### HU-07: Reporte de ingresos y comisiones

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-073 | HU-07 / AC-01 | Denegar el reporte a otros roles | Negativo | Tabla de Decisión | Usuarios cajero, lavador y recepcionista | 1. Buscar la opción "Reporte". 2. Invocar la API. | Rango 2026-12-09 a 2026-12-09 | Opción oculta; HTTP 403 sin datos |
| TC-074 | HU-07 / AC-02 | Consultar un solo día | Límite | BVA | Administrador autenticado; hay pagos el 2026-12-09 | 1. Elegir fechas. 2. Generar. | Inicio y fin 2026-12-09 | HTTP 200 con los pagos del día en hora Perú |
| TC-075 | HU-07 / AC-02 | Rechazar inicio mayor que fin | Límite | BVA | Administrador autenticado | 1. Elegir fechas. 2. Generar. | Inicio 2026-12-10; fin 2026-12-09 | HTTP 422; no se genera reporte |
| TC-076 | HU-07 / AC-02 | Mostrar un rango sin ventas | Negativo | EP | Sin pagos el 2026-12-01 | 1. Generar. | Inicio y fin 2026-12-01 | HTTP 200; totales en 0.00 |
| TC-077 | HU-07 / AC-03 | Calcular las comisiones por tipo de vehículo | Positivo | Tabla de Decisión | 6 pagos del 2026-12-09, uno por tarifa, de Juan Quispe | 1. Generar el reporte. | 15, 30, 20, 40, 25 y 50 soles | Comisiones 1.50, 3.00, 2.40, 4.80, 3.75, 7.50; total 22.95 |
| TC-078 | HU-07 / AC-03 | Excluir atenciones no pagadas | Negativo | EP | 1 pago de 30.00 y 1 atención "Pendiente" de 50.00 el 2026-12-09 | 1. Generar el reporte. | Rango 2026-12-09 | Ventas 30.00; comisión 3.00 |
| TC-079 | HU-07 / AC-04 | Cuadrar los totales por todas las vistas | Positivo | Flujo E2E | Pagos 08 y 09-12: Sedán Completo (Juan, activo) y Camioneta Básico (Luis, inactivo); reloj del servidor fijo en 2026-12-10 08:00 | 1. Generar del 08 al 09. | 30.00 el 2026-12-08 y 25.00 el 2026-12-09 | Efectivo 55.00; Completo 30.00; Básico 25.00; 2026-12-08: 30.00; 2026-12-09: 25.00; Juan: ventas 30.00 y comisión 3.00; Luis: ventas 25.00 y comisión 3.75; comisión total 6.75; hora de corte 2026-12-10 08:00 (momento de generación) |
| TC-080 | HU-07 / AC-05 | Generar el reporte dentro del SLA | Límite | BVA | 31 días con 650 pagos | 1. Generar 1000 veces. 2. Medir. | Rango 2026-11-09 a 2026-12-09 | p99 menor a 5.000 s |
| TC-101 | HU-07 / AC-03 | Asignar la comisión al lavador tras una reasignación | Positivo | Flujo E2E | Reserva de Juan Quispe reasignada a Luis Rojas por baja de Juan | 1. Atender y cobrar la reserva. 2. Generar el reporte del día. | Camioneta; Completo; recibido 50.00 | Comisión 7.50 para Luis Rojas y ninguna para Juan Quispe por esta atención |

### HU-08: Alta y bajas de usuarios y roles

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-081 | HU-08 / AC-01 | Registrar un lavador | Positivo | Flujo E2E | Administrador autenticado; DNI 40112233 sin registrar | 1. Abrir "Usuarios". 2. Completar datos. 3. Elegir rol. 4. Presionar "Registrar". | DNI 40112233; Juan Quispe; juan.quispe@dominio.com; rol Lavador | HTTP 201; "Activo"; 1 correo con usuario 40112233 y clave de 8 caracteres |
| TC-082 | HU-08 / AC-01 | Rechazar alta con cero o dos roles | Negativo | EP | Administrador autenticado; DNI 40112244 sin registrar | 1. Enviar sin rol. 2. Enviar con dos roles. | roles=[] y roles=[Cajero, Lavador] | HTTP 422 en ambos |
| TC-083 | HU-08 / AC-01 | Rechazar documento o correo inválidos | Negativo | EP | Administrador autenticado | 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración. | [1] DNI 4011223; [2] CE 00123456; [3] correo juan@ | [1] a [3]: HTTP 422; no se crea usuario |
| TC-084 | HU-08 / AC-02 | Rechazar trabajador duplicado | Negativo | EP | Existe el DNI 40112233 | 1. Registrarlo otra vez. | DNI 40112233; rol Cajero | HTTP 409; "Usuario se encuentra registrado" |
| TC-085 | HU-08 / AC-03 | Denegar la gestión de usuarios a otros roles | Negativo | Tabla de Decisión | Usuarios cajero, lavador y recepcionista; un trabajador activo y uno inactivo como destino | 1. Con cada rol, buscar "Usuarios". 2. Invocar por API alta, baja, reactivación y restablecimiento de clave. | Alta DNI 40112255; baja y restablecimiento del activo; reactivación del inactivo | Opción oculta; HTTP 403 en las 4 operaciones; ningún usuario cambia |
| TC-086 | HU-08 / AC-04 | Cambiar la clave temporal en el primer ingreso | Positivo | Flujo E2E | Cajero nuevo con clave temporal | 1. Iniciar sesión. 2. Guardar clave nueva. | Caja@26 | HTTP 200; "Contraseña actualizada" |
| TC-087 | HU-08 / AC-04 | Bloquear funciones sin cambiar la clave temporal | Negativo | EP | Cajero con clave temporal sin cambiar | 1. Iniciar sesión. 2. Invocar caja. | Usuario 40112266 | HTTP 403 PASSWORD_CHANGE_REQUIRED |
| TC-088 | HU-08 / AC-04 | Rechazar clave nueva fuera de la política | Negativo | EP | Cajero con clave temporal | 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración. | [1] La@26 (5 caracteres); [2] Lava@2026 (9); [3] Lava2026 (sin especial) | [1] a [3]: HTTP 422 |
| TC-089 | HU-08 / AC-05 | Restablecer clave por el administrador | Positivo | Flujo E2E | Recepcionista activo que olvidó su clave | 1. Administrador restablece. 2. Trabajador ingresa con la temporal. | Usuario 40112277 | Ingresa y debe cambiarla; la anterior ya no funciona |
| TC-090 | HU-08 / AC-05 | Impedir autorrecuperación a trabajadores | Negativo | EP | Trabajador activo con correo registrado | 1. Solicitar recuperación con su correo. | recep@dominio.com | "Si el correo está registrado, recibirás un enlace"; no se envía enlace |
| TC-091 | HU-08 / AC-06 | Permitir baja con 3 administradores | Límite | BVA | 3 administradores activos | 1. Cambiar uno a "Inactivo". | Administrador DNI 40112288 | HTTP 200; quedan 2 |
| TC-092 | HU-08 / AC-06 | Impedir quedar con menos de 2 administradores | Límite | BVA | 2 administradores activos | 1. Cambiar uno a "Inactivo". | Administrador DNI 40112299 | HTTP 409; sigue "Activo" |
| TC-093 | HU-08 / AC-06 | Mantener 2 administradores ante bajas simultáneas | Negativo | Flujo E2E | 3 administradores activos | 1. Dar de baja a dos distintos a la vez. | 2 peticiones simultáneas | 1 HTTP 200 y 1 HTTP 409; quedan 2 |
| TC-094 | HU-08 / AC-07 | Revocar la sesión al dar de baja | Negativo | Flujo E2E | Cajero con sesión abierta | 1. Cambiarlo a "Inactivo". 2. El cajero hace otra petición. | Usuario 40112266 | HTTP 401; tampoco puede iniciar sesión |
| TC-095 | HU-08 / AC-07 | Reactivar un usuario inactivo | Positivo | EP | Cajero "Inactivo" que tenía la clave Caja@26 | 1. Administrador lo cambia a "Activo". 2. Iniciar sesión con la clave anterior. 3. Iniciar sesión con la clave temporal recibida. | Usuario 40112266 | Reactivación HTTP 200 y se emite una clave temporal; la clave anterior da HTTP 401; con la temporal ingresa y debe cambiarla |
| TC-096 | HU-08 / AC-08 | Reasignar la reserva a un lavador libre | Positivo | Tabla de Decisión | Juan sin autos pendientes y con 1 reserva futura; Luis libre en la franja | 1. Dar de baja a Juan. | Reserva 2026-12-15 10:00 | Asignada a Luis; push y SMS "Tu reserva fue reasignada a otro lavador." |
| TC-097 | HU-08 / AC-08 | Cancelar la reserva sin lavador libre | Negativo | Tabla de Decisión | Juan sin autos pendientes y con 1 reserva futura; nadie libre en la franja | 1. Dar de baja a Juan. | Reserva 2026-12-15 10:00 | Cancelada; QR inválido; push y SMS "Tu reserva fue cancelada por falta de lavador disponible." |
| TC-108 | HU-08 / AC-08 | Bloquear la baja solo con autos pendientes | Negativo | Tabla de Decisión | Cuatro lavadores activos, cada uno con un auto: AT-300 de Juan "En lavado", AT-301 de Pedro "En secado", AT-302 de Luis "En espera" y AT-303 de Mario "Listo para recoger" sin pagar; Juan con una reserva futura | 1. Intentar dar de baja a cada uno. 2. Consultar usuarios, atenciones y reserva. | [1] Juan Quispe; [2] Pedro Díaz; [3] Luis Rojas; [4] Mario Torres | [1] a [3]: HTTP 409 con "Lavador con asignación en curso y/o pendiente"; siguen "Activo" con su sesión; atenciones y reserva futura sin cambios ni notificaciones. [4]: HTTP 200; Mario queda "Inactivo" y AT-303 sigue asignada a él |
| TC-112 | HU-08 / AC-04 | Aceptar clave de trabajador de 6 y de 8 caracteres | Límite | BVA | Dos trabajadores con clave temporal | 1. Cada uno inicia sesión y guarda su clave nueva. | [1] Lav@26; [2] Caja@202 | HTTP 200 y "Contraseña actualizada" en ambos |
| TC-121 | HU-08 / AC-08 | Reasignar y cancelar varias reservas en una sola baja | Positivo | Tabla de Decisión | Juan sin autos pendientes y con 2 reservas futuras (10:00 y 11:00); Luis libre a las 10:00; nadie libre a las 11:00 | 1. Dar de baja a Juan. 2. Consultar ambas reservas y los avisos. | Reservas del 2026-12-15 10:00 y 11:00 | La de las 10:00 pasa a Luis y la de las 11:00 se cancela con su QR inválido; cada cliente recibe push y SMS con su mensaje |
| TC-122 | HU-08 / AC-08 | Conservar el QR de una reserva reasignada | Positivo | Flujo E2E | Reserva 2026-12-15 10:00 con QR Q1 de Juan, reasignada a Luis por la baja de Juan; reloj en 10:00 | 1. Escanear Q1. 2. Registrar el ingreso. 3. Consultar la atención. | Q1; ABC-123 | HTTP 200 al escanear; la atención queda asignada a Luis Rojas |
