# Criterios de aceptación y casos de prueba: Car Wash

**Fecha:** 2026-12-10 · **Actualizado:** 2026-12-11 ([estrategia RBT](Estrategia-RBT-HU-Carwash.md)) y 2026-12-12 ([revisión SBTM](Exploratorio-SBTM-HU-Carwash.md)) y 2026-12-17 (HU y [auditoría v32](Auditoria-HU-Carwash-v32.md)) · **Fuente:** [HU-Carwash.md](HU-Carwash.md) · **Apoyo:** [Auditoria-HU-Carwash-v32.md](Auditoria-HU-Carwash-v32.md) · **CSV:** [Casos-Prueba-HU-Carwash.csv](Casos-Prueba-HU-Carwash.csv)

## 1. Resumen y supuestos

### Evaluación por historia

| HU | Título | Evaluación | AC | Casos | Pos. | Neg. | Lím. | Vacíos por definir |
|---|---|---|--:|--:|--:|--:|--:|---|
| HU-01 | Registro seguro e inicio de sesión | Testeable | 17 | 36 | 8 | 18 | 10 | Ninguno. |
| HU-02 | Gestión de reservas y control de capacidad | Testeable; conviene dividirla | 14 | 39 | 8 | 18 | 13 | Ninguno. |
| HU-03 | Estados y notificación en tiempo real | Testeable | 9 | 18 | 7 | 9 | 2 | Ninguno. |
| HU-04 | Atención de lavados (lavador) | Testeable | 7 | 11 | 4 | 7 | 0 | Ninguno. |
| HU-05 | Ingreso y daños previos (checklist) | Testeable | 10 | 25 | 5 | 12 | 8 | Ninguno. |
| HU-06 | Cálculo de tarifas y cobro | Testeable | 12 | 21 | 9 | 9 | 3 | Ninguno. |
| HU-07 | Reporte de ingresos y comisiones | Testeable | 9 | 16 | 4 | 5 | 7 | Ninguno. |
| HU-08 | Alta y bajas de usuarios y roles | Testeable; conviene dividirla | 16 | 39 | 13 | 21 | 5 | Ninguno. |
| **Total** | | | **94** | **205** | **58** | **99** | **48** | |

### Supuestos aplicados
Las reglas propuestas que no estaban en el documento fuente se aprobaron el 2026-12-12 y las de los supuestos 15 a 18 el 2026-12-17; todas son criterio de fallo.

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
13. Reglas confirmadas el 2026-12-12: el QR se consumía al escanearlo (regla reemplazada el 2026-12-17: ver supuesto 15). No se puede dar de baja a un lavador con autos pendientes ("En espera", "En lavado" o "En secado"); "Listo para recoger" no cuenta como pendiente. Las reservas futuras sin ingreso no bloquean la baja: se reasignan o cancelan. Al reactivar un usuario se emite una clave temporal y la anterior deja de funcionar.
14. Confirmado el 2026-12-12: el proveedor de push permite evitar la entrega de un aviso tardío, por lo que TC-120 es ejecutable.
15. Regla vigente desde el 2026-12-17 (HU-Carwash.md), confirmada por el Product Owner: si el ingreso no se guarda, el QR vuelve a estar disponible hasta el fin de la ventana (10 minutos después de la hora reservada). Reemplaza al QR consumido de los supuestos 12 y 13 y obliga a modificar TC-107.
16. Reglas de la HU del 2026-12-17 incorporadas y confirmadas por el Product Owner: bloqueo tras 3 intentos fallidos (1 hora para clientes; el trabajador lo levanta el administrador), 3 solicitudes de recuperación cada 24 horas, anticipación mínima de 3 horas, reversión de "No asistió" por el administrador, aviso 'AVISO_NO_ENTREGADO', corrección de estados por el administrador, registro y revocación de tablets, búsqueda manual de reservas e incidencia de caída en caja.
17. Valores que la HU no fijaba, confirmados por el Product Owner el 2026-12-17 y ya vigentes como criterio de fallo: el borde de los 10 minutos tras revertir "No asistió" es inclusivo; HTTP 409 al corregir o cerrar una atención "Cerrado" y al corregir hacia un estado posterior; HTTP 422 sin motivo en la corrección; el motivo es obligatorio; la carga inicial repetida no duplica nada.
18. Confirmado por el Product Owner el 2026-12-17: el bloqueo de un trabajador (3 intentos fallidos consecutivos) solo lo levanta el administrador al restablecer su clave; no vence con el tiempo. Se mantiene el mismo mensaje de bloqueo de los clientes, como indica la HU. Aplica a TC-189, TC-190 y TC-202.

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
| TC-036 | HU-03 / AC-02 | Entregar push dentro del SLA | Límite | BVA | Push permitido; red estable; entorno de carga | 1. Generar 1000 cambios a "Listo para recoger". 2. Medir del guardado a la aceptación del proveedor. | 1000 atenciones | p99 menor o igual a 5 s |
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
| TC-044 | HU-04 / AC-02 | Rechazar saltos, retrocesos y cierre manual | Negativo | Tabla de Decisión | Una atención por cada estado de origen, asignadas al lavador que envía el cambio | 1. Enviar cada transición por API. | En espera a En secado; En lavado a Listo para recoger; En secado a En lavado; Listo para recoger a Cerrado | Saltos y retrocesos: HTTP 409; marcar Cerrado: HTTP 403; estado sin cambios. Salir de Cerrado o No asistió lo cubren TC-172 (HTTP 403) y TC-195 |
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
| TC-052 | HU-05 / AC-02 | Rechazar escaneo fuera de la ventana | Límite | BVA | Reservas de las 10:00 sin escanear | 1. Escanear a las 09:44. 2. Escanear otra a las 10:11. | 09:44; 10:11 | HTTP 422 y mensaje "QR fuera del horario de atención" en ambos; no se crea atención y el QR no se consume |
| TC-053 | HU-05 / AC-03 | Rechazar QR reutilizado | Negativo | EP | QR que ya inició una atención | 1. Escanear otra vez. | Mismo QR | HTTP 422 QR_ALREADY_USED; mensaje "QR no disponible"; no se crea otra atención |
| TC-054 | HU-05 / AC-03 | Crear una sola atención ante guardado simultáneo en dos tablets | Negativo | Flujo E2E | QR válido sin usar de la reserva de las 10:00; 2 tablets reconocidas con conexión; reloj en 10:00 | 1. Escanear el mismo QR en ambas tablets. 2. Guardar a la vez la placa desde ambas. | ABC-123; 2 peticiones de guardado simultáneas | Ambos escaneos dan HTTP 200 porque el QR no se consume al escanear; 1 guardado da HTTP 201 y la otra tablet recibe HTTP 422 "QR no disponible"; existe 1 sola atención |
| TC-055 | HU-05 / AC-04 | Exigir la placa | Negativo | EP | QR escaneado | 1. Dejar la placa vacía. 2. Continuar. | Placa vacía | "Para continuar, debe ingresar placa del automóvil"; no avanza |
| TC-056 | HU-05 / AC-04 | Validar longitud y formato de la placa | Límite | BVA | QR escaneado | 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración. | [1] ABC-12; [2] ABC-1234; [3] ABC123; [4] AB#-123; [5] ABC-123 | [1] a [4]: HTTP 422; [5]: se acepta |
| TC-057 | HU-05 / AC-05 | Aceptar ingreso sin fotos ni nota | Límite | BVA | QR escaneado; placa ABC-123 | 1. Guardar sin adjuntos. | 0 fotos; nota vacía | HTTP 201; marcado "Sin daños visibles" |
| TC-058 | HU-05 / AC-05 | Aceptar los máximos de fotos y nota | Límite | BVA | QR escaneado; placa ABC-123 | 1. Adjuntar 3 fotos. 2. Escribir nota. 3. Guardar. | 3 PNG de 10485760 bytes; nota de 100 caracteres "A" | HTTP 201 |
| TC-059 | HU-05 / AC-05 | Rechazar cantidad o nota excedida | Límite | BVA | QR escaneado; placa ABC-123 | 1. Ejecutar una iteración independiente por cada dato, con el resto válido. 2. Registrar el veredicto de cada iteración. | [1] 4 JPEG de 1 MB; [2] nota de 101 caracteres "A" | [1] y [2]: HTTP 422 |
| TC-060 | HU-05 / AC-05 | Rechazar formato o peso no permitido | Negativo | EP | QR escaneado; placa ABC-123 | 1. Adjuntar cada archivo. | danio.gif de 1 MB; danio.png de 10485761 bytes | GIF: HTTP 415; pesado: HTTP 413 |
| TC-061 | HU-05 / AC-06 | Impedir alterar fotografías guardadas | Negativo | EP | Ingreso AT-100 guardado con 1 foto | 1. Enviar editar, eliminar y agregar por API. | PUT, DELETE y POST sobre las fotos de AT-100 | HTTP 403 o 405; la foto original se conserva |
| TC-062 | HU-05 / AC-07 | Sincronizar el ingreso guardado sin conexión | Positivo | Flujo E2E | QR escaneado con conexión; luego la tablet pierde la red | 1. Guardar placa, nota y 3 fotos. 2. Reiniciar la app. 3. Restablecer red. | ABC-123; 3 JPEG de 5 MB | 1 atención en servidor con placa, nota, 3 fotos y estado "En espera" |
| TC-032 | HU-05 / AC-07 | Impedir el escaneo sin conexión | Negativo | Flujo E2E | Reserva 10:00; tablet sin red | 1. Intentar escanear a las 10:05. 2. Restablecer red. 3. Escanear a las 10:08. 4. Guardar la placa. | Escaneos 10:05 (sin red) y 10:08 (con red); placa ABC-123 | Sin red se muestra "No se encuentra conectado a una red" y no se encola ninguna atención; a las 10:08 el escaneo se acepta (HTTP 200) y al guardar la placa la atención queda "En espera" |
| TC-106 | HU-05 / AC-07 | Crear una sola atención ante doble Guardar sin conexión | Negativo | Flujo E2E | QR escaneado con conexión; luego la tablet pierde la red | 1. Presionar "Guardar" 2 veces. 2. Restablecer red. | ABC-123; 1 JPEG de 2 MB | 1 sola atención en el servidor con su foto |
| TC-107 | HU-05 / AC-09 | Permitir el reescaneo tras un ingreso no guardado | Límite | BVA | 2 tablets reconocidas con conexión; reserva 10:00 con QR Q1 sin usar; reloj en 10:00 | 1. Escanear Q1 a las 10:00. 2. Cerrar la app sin guardar el ingreso. 3. Reescanear Q1 en la otra tablet a las 10:10. | Q1; reescaneo a las 10:10 | El QR no se consumió: el reescaneo se acepta (HTTP 200) y la atención puede realizarse hasta el fin de la ventana (10:10 inclusive) |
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
| TC-070 | HU-06 / AC-04 | Rechazar cobro antes de terminar el lavado | Negativo | EP | Atención "En secado" | 1. Intentar pagar. | Recibido 20.00 | HTTP 409 ORDER_NOT_READY; sigue "Pendiente" |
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
| TC-080 | HU-07 / AC-05 | Generar el reporte dentro del SLA | Límite | BVA | 31 días con 650 pagos | 1. Generar 1000 veces. 2. Medir. | Rango 2026-11-09 a 2026-12-09 | p99 menor a 5 s |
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
| TC-092 | HU-08 / AC-06 | Impedir quedar con menos de 2 administradores | Límite | BVA | 2 administradores activos | 1. Cambiar uno a "Inactivo". | Administrador DNI 40112299 | HTTP 409 "Debe haber al menos 2 administradores activos"; sigue "Activo" |
| TC-093 | HU-08 / AC-06 | Mantener 2 administradores ante bajas simultáneas | Negativo | Flujo E2E | 3 administradores activos | 1. Dar de baja a dos distintos a la vez. | 2 peticiones simultáneas | 1 HTTP 200 y 1 HTTP 409; quedan 2 |
| TC-094 | HU-08 / AC-07 | Revocar la sesión al dar de baja | Negativo | Flujo E2E | Cajero con sesión abierta | 1. Cambiarlo a "Inactivo". 2. El cajero hace otra petición. | Usuario 40112266 | HTTP 401; tampoco puede iniciar sesión |
| TC-095 | HU-08 / AC-07 | Reactivar un usuario inactivo | Positivo | EP | Cajero "Inactivo" que tenía la clave Caja@26 | 1. Administrador lo cambia a "Activo". 2. Iniciar sesión con la clave anterior. 3. Iniciar sesión con la clave temporal recibida. | Usuario 40112266 | Reactivación HTTP 200 y se emite una clave temporal; la clave anterior da HTTP 401; con la temporal ingresa y debe cambiarla |
| TC-096 | HU-08 / AC-08 | Reasignar la reserva a un lavador libre | Positivo | Tabla de Decisión | Juan sin autos pendientes y con 1 reserva futura; Luis libre en la franja | 1. Dar de baja a Juan. | Reserva 2026-12-15 10:00 | Asignada a Luis; push y SMS "Tu reserva fue reasignada a otro lavador." |
| TC-097 | HU-08 / AC-08 | Cancelar la reserva sin lavador libre | Negativo | Tabla de Decisión | Juan sin autos pendientes y con 1 reserva futura; nadie libre en la franja | 1. Dar de baja a Juan. | Reserva 2026-12-15 10:00 | Cancelada; QR inválido; push y SMS "Tu reserva fue cancelada por falta de lavador disponible." |
| TC-108 | HU-08 / AC-08 | Bloquear la baja solo con autos pendientes | Negativo | Tabla de Decisión | Cuatro lavadores activos, cada uno con un auto: AT-300 de Juan "En lavado", AT-301 de Pedro "En secado", AT-302 de Luis "En espera" y AT-303 de Mario "Listo para recoger" sin pagar; Juan con una reserva futura | 1. Intentar dar de baja a cada uno. 2. Consultar usuarios, atenciones y reserva. | [1] Juan Quispe; [2] Pedro Díaz; [3] Luis Rojas; [4] Mario Torres | [1] a [3]: HTTP 409 con "Lavador con asignación en curso y/o pendiente"; siguen "Activo" con su sesión; atenciones y reserva futura sin cambios ni notificaciones. [4]: HTTP 200; Mario queda "Inactivo" y AT-303 sigue asignada a él |
| TC-112 | HU-08 / AC-04 | Aceptar clave de trabajador de 6 y de 8 caracteres | Límite | BVA | Dos trabajadores con clave temporal | 1. Cada uno inicia sesión y guarda su clave nueva. | [1] Lav@26; [2] Caja@202 | HTTP 200 y "Contraseña actualizada" en ambos |
| TC-121 | HU-08 / AC-08 | Reasignar y cancelar varias reservas en una sola baja | Positivo | Tabla de Decisión | Juan sin autos pendientes y con 2 reservas futuras (10:00 y 11:00); Luis libre a las 10:00; nadie libre a las 11:00 | 1. Dar de baja a Juan. 2. Consultar ambas reservas y los avisos. | Reservas del 2026-12-15 10:00 y 11:00 | La de las 10:00 pasa a Luis y la de las 11:00 se cancela con su QR inválido; cada cliente recibe push y SMS con su mensaje |
| TC-122 | HU-08 / AC-08 | Conservar el QR de una reserva reasignada | Positivo | Flujo E2E | Reserva 2026-12-15 10:00 con QR Q1 de Juan, reasignada a Luis por la baja de Juan; reloj en 10:00 | 1. Escanear Q1. 2. Registrar el ingreso. 3. Consultar la atención. | Q1; ABC-123 | HTTP 200 al escanear; la atención queda asignada a Luis Rojas |

---

## Actualización 2026-12-16 (auditoría v23)

HU-Carwash.md incorporó las reglas de la auditoría v23 (el archivo ya no existe; la versión vigente es la [v32](Auditoria-HU-Carwash-v32.md)). El CSV sumó **21 casos (TC-123 a TC-143)**, con un total de 143. Todos quedaron "No ejecutado" hasta implementar su regla, ya aprobada por el Product Owner el 2026-12-16. El 2026-12-17 se sumaron TC-144 a TC-203 y se fusionaron TC-154, TC-156 y TC-183 en TC-125, TC-020 y TC-138: la matriz tenía **199 casos**; el mismo día se sumaron TC-204 a TC-209 (G-10 a G-15 de la reevaluación SBTM) y quedaron **205**.

| HU | Criterio nuevo o cambiado | Casos |
|---|---|---|
| HU-01 | Bloqueo tras 3 intentos (HTTP 423); 3 solicitudes de recuperación cada 24 h (HTTP 429); un enlace nuevo anula los anteriores; máximo de 60 caracteres | TC-123 a TC-127 |
| HU-02 | Anticipación mínima de 3 horas; sin lavador libre (NO_WASHER_AVAILABLE); estado "No asistió" visible al cliente | TC-128 a TC-130 |
| HU-03 | Hora de última actualización sin red; 2 reintentos de SMS | TC-131, TC-132 |
| HU-04 | Conflicto al sincronizar (HTTP 409) | TC-133 |
| HU-05 | Placa en mayúsculas y formato; notas inalterables (TC-135 se eliminó y su regla pasó a TC-052) | TC-134, TC-136 |
| HU-06 | Reimpresión de boleta; cobro solo con conexión | TC-137, TC-138 |
| HU-07 | Rango máximo de 31 días sin fechas futuras; comisión con 2 decimales | TC-139, TC-140 |
| HU-08 | Clave temporal de 48 h; reenvío de accesos; revocar una tablet | TC-141 a TC-143 |

### A. Caso modificado

| Caso | Motivo | Antes | Ahora |
|---|---|---|---|
| TC-107 | La HU (L159) dice que si el ingreso no se guarda, el QR vuelve a estar disponible hasta el fin de la ventana; el caso exigía "QR no disponible" | Reescaneo a las 10:00 rechazado por QR consumido (AC-03) | Reescaneo a las 10:10 aceptado (AC-09); a las 10:11 se rechaza en TC-176 |

Con la implementación actual este caso fallará hasta que se corrija el comportamiento del QR.

### B. Reglas nuevas y casos que las cubren

| HU | Reglas incorporadas o sin cubrir hasta ahora | Casos nuevos |
|---|---|---|
| HU-01 | Duración y levantamiento del bloqueo, correo de aviso, reinicio del contador de recuperación, cierre de sesiones al cambiar la clave, falla del correo y del registro, documento de un trabajador, requisitos visibles, p95 | TC-144 a TC-153 (el reinicio a las 24 h está en TC-125) |
| HU-02 | Capacidad real de la franja, QR firmado e identificable, modificación atómica, cancelación fuera del máximo diario, reversión de "No asistió", p95 | TC-155, TC-157 a TC-164 |
| HU-03 | Estado en 5 s y resincronización, 'AVISO_NO_ENTREGADO' y marca en caja, SLA con cola offline | TC-165 a TC-171 |
| HU-04 | Atención "Cerrado" o "No asistió" inmutable, lista con refresco | TC-172 a TC-173 |
| HU-05 | Búsqueda manual con la ventana del QR, QR disponible si el ingreso no se guarda, solo con reserva | TC-174 a TC-177 |
| HU-06 | Búsqueda por placa y hora, contenido y numeración de la boleta, cancelar el diálogo, incidencia de caída, falla de la boleta | TC-178 a TC-182 y TC-184 (el cobro al volver la red está en TC-138) |
| HU-07 | Días en hora de Perú, atenciones por lavador, hora de corte, "Reintente" a los 15 s, fechas futuras | TC-185 a TC-188 y TC-203 |
| HU-08 | Bloqueo del trabajador, documento de un cliente, baja atómica, corrección de estados, tablets y carga inicial, doble toque, clave temporal | TC-189 a TC-202 |

### C. Criterios de aceptación nuevos (Gherkin)

#### HU-01: Registro seguro e inicio de sesión

```gherkin
# language: es
Característica: HU-01 Reglas incorporadas el 2026-12-17

  Esquema del escenario: AC-10 - Bloqueo tras 3 intentos fallidos
    Dado un cliente con <fallos> intentos fallidos consecutivos
    Cuando inicia sesión con la clave correcta
    Entonces el resultado es "<resultado>"

    Ejemplos:
      | fallos | resultado                                         |
      | 2      | HTTP 200 y el contador vuelve a 0                 |
      | 3      | HTTP 423 "Cuenta bloqueada. Vuelve a intentarlo en 1 hora" |

  Esquema del escenario: AC-11 - Solicitudes de recuperación cada 24 horas
    Dado un cliente con <previas> solicitudes de recuperación en las últimas 24 horas
    Cuando solicita otra
    Entonces la API responde HTTP <status>
    Y un enlace nuevo anula los anteriores

    Ejemplos:
      | previas | status |
      | 2       | 202    |
      | 3       | 429    |

  Escenario: AC-12 - El bloqueo dura 1 hora o hasta cambiar la clave
    Dado una cuenta bloqueada
    Cuando pasa 1 hora o el cliente cambia su contraseña con el enlace de recuperación
    Entonces puede iniciar sesión y el contador vuelve a 0
    Y al bloquearse se envió 1 correo de aviso

  Escenario: AC-13 - Cambio de contraseña y falla del correo
    Dado un cliente con sesiones abiertas
    Cuando cambia su contraseña con el enlace
    Entonces sus sesiones se cierran
    Y si el servicio de correo falla la solicitud se reintenta con el mismo mensaje genérico

  Escenario: AC-14 - Servicio de registro sin respuesta
    Dado que el servicio no responde
    Cuando presiona "Registrar"
    Entonces se muestra "Error al registrar, vuelva a intentarlo"
    Y el reintento con la misma clave no crea una segunda cuenta

  Escenario: AC-15 - Documento de un trabajador
    Dado un trabajador "Activo" o "Inactivo" con DNI "40112233"
    Cuando una persona se registra como cliente con ese DNI
    Entonces se muestra "Usuario se encuentra registrado" (HTTP 409)

  Escenario: AC-16 - Requisitos de contraseña visibles
    Cuando el cliente enfoca el campo contraseña
    Entonces ve los requisitos junto al campo y cuáles ya cumple

  Escenario: AC-17 - Rendimiento
    Cuando se ejecutan registros e inicios de sesión bajo carga
    Entonces el p95 es menor o igual a 2 segundos
```

#### HU-02: Gestión de reservas y control de capacidad

```gherkin
# language: es
Característica: HU-02 Reglas incorporadas el 2026-12-17

  Esquema del escenario: AC-09 - Anticipación mínima de 3 horas
    Dado que la hora actual es <hora>
    Cuando reserva la franja de las 15:00
    Entonces la API responde HTTP <status>

    Ejemplos:
      | hora  | status |
      | 12:00 | 201    |
      | 12:01 | 422    |

  Esquema del escenario: AC-10 - Capacidad real de la franja
    Dado <activos> lavadores activos y <reservas> reservas en la franja
    Cuando un cliente intenta reservar
    Entonces el resultado es "<resultado>"

    Ejemplos:
      | activos | reservas | resultado           |
      | 2      | 2        | NO_WASHER_AVAILABLE |
      | 4      | 3        | SLOT_FULL           |

  Escenario: AC-11 - QR firmado e identificable
    Dado el QR de una reserva
    Cuando se altera el token
    Entonces se rechaza con "QR no disponible"
    Y cada QR muestra hora, vehículo y paquete de su reserva

  Escenario: AC-12 - Modificar es atómico y cancelar no cuenta
    Dado una modificación rechazada por franja llena
    Entonces la reserva original y su QR siguen vigentes
    Y una reserva cancelada no cuenta para el máximo de 2 por día

  Escenario: AC-13 - Reversión de "No asistió"
    Dado una reserva en "No asistió"
    Cuando el administrador la revierte
    Entonces puede escanearse durante 10 minutos
    Y una atención "Cerrado" no se puede revertir

  Escenario: AC-14 - Rendimiento
    Cuando se crean y modifican reservas bajo carga
    Entonces el p95 es menor o igual a 3 segundos
```

#### HU-03: Estados y notificación en tiempo real

```gherkin
# language: es
Característica: HU-03 Reglas incorporadas el 2026-12-17

  Escenario: AC-05 - Última actualización sin conexión
    Dado la app sin conexión
    Entonces muestra el último estado con su hora de actualización

  Escenario: AC-06 - Reintentos del SMS
    Dado un proveedor de SMS con falla
    Cuando se envía el aviso
    Entonces se reintenta hasta 2 veces

  Escenario: AC-07 - Estado visible y resincronización
    Dado un cliente con la app abierta
    Cuando el estado cambia en el servidor
    Entonces lo ve en 5 segundos o menos (p99) y, tras reconectarse, la app se resincroniza

  Escenario: AC-08 - Aviso no entregado
    Dado que los 3 envíos de SMS fallaron
    Entonces el aviso queda en AVISO_NO_ENTREGADO y la atención sigue en "Listo para recoger"
    Y caja muestra "⚠ Cliente sin notificar" hasta cobrar o confirmar que se avisó

  Escenario: AC-09 - SLA del push
    Dado un cambio guardado desde una tablet con cola offline pendiente
    Cuando la tablet sincroniza
    Entonces el SLA de 5 segundos se mide desde la confirmación del servidor
```

#### HU-04: Atención de lavados de vehículos

```gherkin
# language: es
Característica: HU-04 Reglas incorporadas el 2026-12-17

  Escenario: AC-08 - Conflicto al sincronizar
    Dado un cambio guardado sin conexión
    Cuando el servidor responde HTTP 409
    Entonces el cambio local se descarta y se muestra el estado vigente

  Esquema del escenario: AC-09 - Atenciones no modificables
    Dado una atención en "<estado>"
    Cuando el lavador guarda un cambio
    Entonces la API responde HTTP 403

    Ejemplos:
      | estado     |
      | Cerrado    |
      | No asistió |

  Escenario: AC-10 - Lista actualizada al confirmar el ingreso
    Dado un lavador con su lista abierta
    Cuando el recepcionista confirma el ingreso de su vehículo
    Entonces la atención aparece en la lista con refresco automático
```

#### HU-05: Registro de ingreso y daños previos

```gherkin
# language: es
Característica: HU-05 Reglas incorporadas el 2026-12-17

  Escenario: AC-08 - Búsqueda manual
    Dado un QR ilegible
    Cuando el recepcionista busca la reserva por documento del cliente
    Entonces se aplica la misma ventana del QR y la búsqueda queda registrada con el usuario

  Esquema del escenario: AC-09 - QR disponible si el ingreso no se guarda
    Dado una reserva a las 10:00 con un ingreso escaneado y no guardado
    Cuando se reescanea el QR a las <hora>
    Entonces el resultado es "<resultado>"

    Ejemplos:
      | hora  | resultado                           |
      | 10:10 | aceptado                            |
      | 10:11 | QR fuera del horario de atención    |

  Escenario: AC-10 - Solo con reserva
    Dado un cliente sin reserva de la aplicación móvil
    Cuando se intenta crear su atención
    Entonces el sistema la rechaza
```

#### HU-06: Cobro en efectivo con cálculo automático de tarifas

```gherkin
# language: es
Característica: HU-06 Reglas incorporadas el 2026-12-17

  Escenario: AC-06 - Reimpresión de la boleta
    Dado un pago registrado
    Cuando se reimprime la boleta
    Entonces el pago no se anula

  Escenario: AC-07 - Cobro sin conexión
    Dado la caja sin internet
    Cuando presiona "Pagar"
    Entonces se muestra "No se encuentra conectado a una red" y no se registra el pago

  Escenario: AC-08 - Localizar la atención
    Dado atenciones "Listo para recoger"
    Cuando el cajero busca por placa y hora de reserva
    Entonces ve solo la atención que coincide

  Escenario: AC-09 - Contenido y numeración de la boleta
    Dado un pago registrado
    Entonces la boleta tiene número correlativo, fecha y hora, documento, placa, tipo de vehículo, paquete, total, recibido y vuelto

  Escenario: AC-10 - Diálogo de confirmación
    Cuando el cajero cancela el diálogo de pago
    Entonces no se registra el cobro

  Escenario: AC-11 - Caída de conexión en caja
    Dado la caja sin internet
    Entonces el auto no se entrega sin pago y el administrador solo registra la incidencia
    Y al volver la conexión el cobro se realiza normalmente

  Escenario: AC-12 - Falla de la boleta
    Dado un servicio de boleta caído
    Cuando el cajero cobra
    Entonces el pago permanece registrado y la boleta se puede reimprimir
```

#### HU-07: Reporte de ingresos diarios y comisiones

```gherkin
# language: es
Característica: HU-07 Reglas incorporadas el 2026-12-17

  Escenario: AC-06 - Días en hora de Perú
    Dado pagos a las 23:59 y a las 00:00 hora de Perú
    Cuando se genera el reporte
    Entonces cada pago se agrupa en su día de Perú

  Escenario: AC-07 - Atenciones por lavador
    Cuando se genera el reporte
    Entonces cada lavador muestra su cantidad de atenciones pagadas, sus ventas y su comisión

  Escenario: AC-08 - Hora de corte
    Dado un reporte generado a una hora de corte
    Cuando entra un pago posterior
    Entonces el reporte generado no lo incluye y sus totales son consistentes

  Escenario: AC-09 - Sin respuesta
    Cuando se presiona "Generar" y no hay respuesta en 15 s
    Entonces el botón estuvo deshabilitado, se muestra "Reintente" y no cambia ningún dato
```

#### HU-08: Alta y bajas de usuarios/roles

```gherkin
# language: es
Característica: HU-08 Reglas incorporadas el 2026-12-17

  Escenario: AC-09 - Clave temporal
    Dado un alta de trabajador
    Entonces la clave temporal tiene 8 caracteres alfanuméricos y vence a las 48 horas

  Escenario: AC-10 - Reenvío de accesos
    Dado que el correo de accesos falla
    Entonces la invitación queda "PENDIENTE_ENVIO" y el administrador puede reenviarla

  Escenario: AC-11 - Revocar una tablet
    Dado una tablet reconocida
    Cuando el administrador la revoca
    Entonces se cierran sus sesiones al instante

  Esquema del escenario: AC-12 - Bloqueo del trabajador
    Dado un trabajador con <fallos> intentos fallidos consecutivos
    Cuando inicia sesión con la clave correcta
    Entonces la API responde HTTP <status>

    Ejemplos:
      | fallos | status |
      | 2      | 200    |
      | 3      | 423    |

  Escenario: AC-12 - Desbloqueo por el administrador
    Dado un trabajador bloqueado
    Cuando el administrador restablece su clave
    Entonces ingresa con la clave temporal y debe cambiarla

  Escenario: AC-13 - Documento de un cliente
    Dado un cliente con DNI "45678912"
    Cuando el administrador da de alta un trabajador con ese DNI
    Entonces se muestra "Usuario se encuentra registrado" (HTTP 409)

  Escenario: AC-14 - Baja y reasignación en una transacción
    Dado una baja con reasignación que falla
    Entonces no se aplica ningún cambio

  Escenario: AC-15 - Corrección de estados por el administrador
    Dado una atención que no está "Cerrado"
    Cuando el administrador la lleva a un estado anterior con motivo
    Entonces se registra quién, cuándo y por qué, y el cliente recibe "Tu atención fue actualizada a '<estado>'."
    Y al volver a "Listo para recoger" se notifica de nuevo

  Escenario: AC-16 - Tablets y carga inicial
    Dado un administrador
    Cuando registra una tablet
    Entonces los trabajadores pueden ingresar desde ella
    Y la carga inicial crea los 2 primeros administradores y la primera tablet
```

### D. Casos TC-123 a TC-202 por historia

#### HU-01: Registro seguro e inicio de sesión

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-123 | HU-01 / AC-10 | Bloquear la cuenta tras 3 intentos fallidos | Negativo | Transición de estados | Cliente registrado, DNI 45678912 | 1. Iniciar sesión 3 veces con clave incorrecta. 2. Intentar un 4.º inicio con la clave correcta. | DNI 45678912; clave incorrecta Lava@999; clave correcta Lava@202 | Intentos 1 a 3: HTTP 401 con mensaje genérico. 4.º intento: HTTP 423 y "Cuenta bloqueada. Vuelve a intentarlo en 1 hora" |
| TC-124 | HU-01 / AC-10 | Reiniciar el contador de intentos con un inicio exitoso | Positivo | Transición de estados | Cliente registrado con 2 intentos fallidos | 1. Iniciar sesión con la clave correcta. 2. Fallar 2 veces más. 3. Iniciar con la clave correcta. | DNI 45678912; clave Lava@202 y Lava@999 | HTTP 200 en los pasos 1 y 3; la cuenta no se bloquea |
| TC-125 | HU-01 / AC-11 | Limitar a 3 solicitudes de recuperación cada 24 horas | Límite | BVA | Cliente con correo registrado; reloj controlado | 1. Solicitar recuperación 3 veces el 2026-12-15 a las 08:00. 2. Solicitar una 4.ª el 2026-12-16 a las 07:59. 3. Solicitar otra el 2026-12-16 a las 08:01. | ana.perez@dominio.com | Solicitudes 1 a 3: HTTP 202. La 4.ª: HTTP 429. La de las 08:01: HTTP 202 y el contador vuelve a 1 |
| TC-126 | HU-01 / AC-11 | Anular los enlaces anteriores al pedir uno nuevo | Negativo | Transición de estados | Cliente con correo registrado | 1. Solicitar recuperación (enlace E1). 2. Solicitar otra (enlace E2). 3. Usar E1. 4. Usar E2. | ana.perez@dominio.com | E1: HTTP 410 y "Enlace caducado y/o utilizado". E2: HTTP 200 |
| TC-127 | HU-01 / AC-03 | Validar longitud máxima de nombre, apellidos y correo | Límite | BVA | Formulario "Crear cuenta" abierto | 1. Ejecutar una iteración por dato con el resto válido. 2. Registrar el veredicto de cada una. | [1] nombre de 60; [2] nombre de 61; [3] apellidos de 60; [4] apellidos de 61; [5] correo de 60; [6] correo de 61 caracteres | [1], [3] y [5]: HTTP 201. [2], [4] y [6]: HTTP 422 y no se crea cuenta |
| TC-144 | HU-01 / AC-12 | Levantar el bloqueo pasada 1 hora | Límite | BVA | Cuenta de Ana Pérez (DNI 45678912, clave Lava@202) bloqueada a las 08:00 tras 3 intentos fallidos; reloj controlado | 1. Con el reloj en 08:59:59 iniciar sesión con la clave correcta. 2. Con el reloj en 09:00:01 iniciar sesión con la clave correcta. | DNI 45678912; clave Lava@202 | [1] HTTP 423 "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"; [2] HTTP 200 y el contador de intentos vuelve a 0 |
| TC-145 | HU-01 / AC-12 | Levantar el bloqueo al cambiar la contraseña con el enlace | Positivo | Flujo E2E | Cuenta de Ana Pérez bloqueada hace 10 minutos; correo ana.perez@dominio.com registrado | 1. Solicitar recuperación con el correo. 2. Abrir el enlace recibido y guardar la clave nueva. 3. Iniciar sesión con la clave nueva. | ana.perez@dominio.com; clave nueva Nueva@27 | HTTP 200 al iniciar sesión sin esperar 1 hora; contador de intentos en 0 |
| TC-146 | HU-01 / AC-12 | Enviar un correo de aviso al bloquearse la cuenta | Positivo | Flujo E2E | Cuenta de Ana Pérez activa con clave Lava@202; proveedor de correo simulado | 1. Fallar 3 veces el inicio de sesión. 2. Intentar una 4.ª vez. 3. Consultar la bandeja simulada. | DNI 45678912; clave errada Lava@999 (3 veces) | El 4.º intento da HTTP 423; se envía 1 correo a ana.perez@dominio.com avisando del bloqueo y no se envía ningún otro |
| TC-147 | HU-01 / AC-12 | Mantener el bloqueo aunque la clave sea correcta | Negativo | EP | Cuenta de Ana Pérez bloqueada hace 10 minutos | 1. Iniciar sesión con la clave correcta. | DNI 45678912; clave Lava@202 | HTTP 423; "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"; no se crea sesión |
| TC-148 | HU-01 / AC-13 | Cerrar las sesiones abiertas al cambiar la contraseña | Negativo | Flujo E2E | Ana Pérez con 2 sesiones abiertas (token T1 en el celular A y T2 en el celular B) | 1. Solicitar recuperación. 2. Cambiar la clave con el enlace. 3. Consultar las reservas con T1 y con T2. 4. Iniciar sesión con la clave nueva. | Clave nueva Nueva@27; T1; T2 | HTTP 401 con T1 y con T2; el inicio de sesión con Nueva@27 devuelve HTTP 200 con un token nuevo |
| TC-149 | HU-01 / AC-13 | Reintentar el correo de recuperación si el servicio falla | Negativo | Flujo E2E | Ana Pérez registrada; proveedor de correo simulado que falla el 1.er envío (HTTP 503) y acierta el 2.º | 1. Solicitar recuperación con el correo. 2. Esperar el reintento. | ana.perez@dominio.com | Siempre HTTP 202 y "Si el correo está registrado, recibirás un enlace"; el sistema reintenta y llega 1 solo correo con 1 enlace |
| TC-150 | HU-01 / AC-14 | Mostrar el error y no duplicar la cuenta si el servicio no responde | Negativo | Flujo E2E | DNI 45678912 sin registrar; servicio de registro simulado sin respuesta | 1. Completar el formulario y presionar "Registrar". 2. Restablecer el servicio. 3. Reintentar con la misma clave. | idempotency_key K-9001; DNI 45678912; Ana; Pérez Soto; celular 987654321; ana.perez@dominio.com; clave Lava@202 | El 1.er intento muestra "Error al registrar, vuelva a intentarlo"; el reintento da HTTP 201 "Registro exitoso" y existe 1 sola cuenta |
| TC-151 | HU-01 / AC-15 | Rechazar como cliente el documento de un trabajador activo o inactivo | Negativo | Tabla de Decisión | Trabajadores Juan Quispe (DNI 40112233, "Activo") y Pedro Díaz (DNI 40112244, "Inactivo"); ningún cliente con esos documentos | 1. Registrar como cliente el DNI 40112233. 2. Registrar como cliente el DNI 40112244. | DNI 40112233 con juan.cliente@dominio.com; DNI 40112244 con pedro.cliente@dominio.com; clave Lava@202 | HTTP 409 en ambos; "Usuario se encuentra registrado"; no se crea ninguna cuenta de cliente |
| TC-152 | HU-01 / AC-16 | Mostrar junto al campo los requisitos de la contraseña y los cumplidos | Positivo | EP | Pantalla "Crear cuenta" abierta | 1. Enfocar el campo contraseña. 2. Escribir "Lava". 3. Completar hasta "Lava@2". | Lava; Lava@2 | Junto al campo se listan 6 a 8 caracteres, letra, número y carácter especial; con "Lava" solo se marca "letra"; con "Lava@2" se marcan los 4 requisitos |
| TC-153 | HU-01 / AC-17 | Cumplir p95 menor o igual a 2 s en registro e inicio de sesión | Límite | BVA | Entorno de carga con 500 clientes; sin cuentas con los DNI de prueba | 1. Ejecutar 100 registros. 2. Ejecutar 100 inicios de sesión. 3. Calcular el p95 de cada operación. | 100 registros con DNI 50000001 a 50000100; 100 inicios de sesión | p95 menor o igual a 2 s en ambas operaciones |

#### HU-02: Gestión de reservas y control de capacidad

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-128 | HU-02 / AC-09 | Exigir 3 horas de anticipación para reservar | Límite | BVA | Hoy 2026-12-15; franja 15:00 libre con Juan Quispe y Luis Rojas libres; clientes DNI 45678912 y 71234567 sin reservas | 1. Con el reloj en 12:00 reservar la franja de las 15:00 con Juan Quispe. 2. Con el reloj en 12:01 reservar la misma franja con Luis Rojas y el otro cliente. | [1] reloj 12:00 (3 h 00 min), Juan Quispe; [2] reloj 12:01 (2 h 59 min), Luis Rojas; Sedán; Básico | [1] HTTP 201 y 1 QR; [2] HTTP 422 y no se genera QR |
| TC-129 | HU-02 / AC-04 | Ofrecer otra franja si no hay lavador libre | Negativo | EP | Un solo lavador activo, Juan Quispe, con reserva el 2026-12-15 10:00; la franja tiene 1 reserva y 2 cupos; otro cliente autenticado | 1. Abrir la lista de lavadores de la franja. 2. Intentar confirmar la reserva. | Sedán; Básico; franja 2026-12-15 10:00 | La lista no tiene lavadores seleccionables; la confirmación da HTTP 409 NO_WASHER_AVAILABLE; sin QR; la app ofrece elegir otra franja |
| TC-130 | HU-02 / AC-07 | Mostrar "No asistió" al cliente | Positivo | Transición de estados | Reserva a las 10:00 sin escaneo; reloj 10:11 | 1. Consultar la reserva en la app del cliente. | Reserva 2026-12-15 10:00 | Estado "No asistió" visible; el cupo de las 10:00 no se vuelve a ofrecer |
| TC-155 | HU-02 / AC-10 | Limitar la franja a los lavadores activos libres | Límite | BVA | Solo 2 lavadores activos libres (Juan Quispe y Luis Rojas) el 2026-12-15 10:00; franja con 0 reservas; reloj 2026-12-14 08:00 | 1. Reservar con Juan Quispe. 2. Reservar con Luis Rojas con otro cliente. 3. Intentar una 3.ª reserva con un 3.er cliente. | Sedán; Básico; clientes DNI 45678912, 71234567 y 71234568 | Las 2 primeras HTTP 201; la 3.ª HTTP 409 NO_WASHER_AVAILABLE y sin QR; la franja queda con 2 reservas |
| TC-157 | HU-02 / AC-11 | Rechazar un QR alterado | Negativo | EP | Reserva 2026-12-15 10:00 con QR Q1 válido; tablet con conexión; reloj 09:55 | 1. Cambiar el último carácter del token de Q1. 2. Escanear el QR alterado. 3. Escanear el Q1 original. | Q1 alterado y Q1 original | El alterado: HTTP 422 "QR no disponible" y no se crea atención; el original sigue siendo válido |
| TC-158 | HU-02 / AC-11 | Identificar cada QR con su reserva | Positivo | EP | Ana Pérez con 2 reservas a las 11:00 el 2026-12-15: R1 Sedán Básico (QR Q1) y R2 Camioneta Completo (QR Q2); reloj 10:55 | 1. Abrir el detalle de R1 y de R2. 2. Escanear Q2 en recepción. | Q1; Q2 | Cada QR muestra hora 11:00, vehículo y paquete de su reserva; escanear Q2 abre solo R2 con "Camioneta" y "Completo"; Q1 sigue disponible |
| TC-159 | HU-02 / AC-12 | Conservar la reserva original y su QR si se rechaza la modificación | Negativo | Tabla de Decisión | Franja 2026-12-15 16:00 con 3 reservas; reserva R1 de Ana Pérez a las 10:00 con QR Q1; reloj 2026-12-14 08:00 | 1. Modificar R1 a las 16:00. 2. Consultar R1. 3. Escanear Q1 el 2026-12-15 a las 09:55. | R1 a 16:00 | HTTP 409 SLOT_FULL; R1 sigue a las 10:00; Q1 sigue vigente y se acepta; no se generó ningún QR nuevo |
| TC-160 | HU-02 / AC-12 | Excluir las reservas canceladas del máximo diario | Positivo | EP | Ana Pérez con 2 reservas el 2026-12-15 (10:00 y 11:00); franja 16:00 libre; reloj 2026-12-14 08:00 | 1. Cancelar la reserva de las 11:00. 2. Crear una reserva a las 16:00. | Sedán; Básico; 16:00; lavador Juan Quispe | La cancelación da HTTP 200 y la franja 11:00 recupera 1 cupo; la nueva reserva da HTTP 201; Ana queda con 2 reservas activas (10:00 y 16:00) |
| TC-161 | HU-02 / AC-13 | Revertir "No asistió" y permitir escanear 10 minutos | Límite | BVA | Reservas R-300 (Ana Pérez) y R-301 (DNI 71234567) de las 2026-12-15 10:00 en "No asistió" sin escaneo; administrador y recepcionista autenticados | 1. El administrador revierte ambas a las 10:12. 2. La recepcionista escanea el QR de R-300 a las 10:22. 3. La recepcionista escanea el QR de R-301 a las 10:23. 4. Guardar la placa de R-300. | Reversión 10:12; escaneos 10:22 y 10:23; placa ABC-123 | Ambas reversiones dan HTTP 200; R-300: el escaneo da HTTP 200 y, al guardar la placa, la atención queda "En espera"; R-301: HTTP 422 "QR fuera del horario de atención" (borde inclusivo) |
| TC-162 | HU-02 / AC-13 | Impedir revertir una atención "Cerrado" | Negativo | EP | Atención AT-400 pagada y en "Cerrado"; administrador autenticado | 1. Intentar revertir AT-400. | AT-400 | HTTP 409; AT-400 sigue "Cerrado"; no se registra ninguna corrección |
| TC-163 | HU-02 / AC-13 | Denegar la reversión de "No asistió" a otros roles | Negativo | Tabla de Decisión | Reserva R-300 en "No asistió"; usuarios recepcionista, cajero y lavador autenticados | 1. Invocar la reversión con cada rol. | R-300 | HTTP 403 en los 3; R-300 sigue "No asistió" |
| TC-164 | HU-02 / AC-14 | Cumplir p95 menor o igual a 3 s al crear y modificar reservas | Límite | BVA | Entorno de carga con franjas libres del 2026-12-15 al 2026-12-19 | 1. Ejecutar 100 creaciones. 2. Ejecutar 100 modificaciones. 3. Calcular el p95 de cada operación. | 100 reservas Sedán Básico | p95 menor o igual a 3 s en ambas operaciones |

#### HU-03: Estados y notificación en tiempo real

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-131 | HU-03 / AC-05 | Mostrar la última hora de actualización sin conexión | Positivo | Flujo E2E | Cliente con atención "En lavado"; app sin conexión | 1. Cortar la conexión de la app. 2. Abrir el seguimiento. 3. Restablecer la conexión. | Atención "En lavado" | Se muestra el último estado con su hora de actualización; al reconectar se resincroniza sin recargar |
| TC-132 | HU-03 / AC-06 | Reintentar el SMS hasta 2 veces si el proveedor falla | Negativo | EP | Push no permitido; proveedor de SMS con fallo | 1. Pasar la atención a "Listo para recoger". | Proveedor de SMS que falla 2 veces y acepta la 3.ª | 1 SMS entregado tras 2 reintentos; el cliente recibe un solo aviso |
| TC-165 | HU-03 / AC-07 | Mostrar cada cambio de estado en la app en 5 s o menos | Límite | BVA | App del cliente abierta con conexión; atención AT-500 "En espera"; entorno de carga | 1. Guardar "En lavado" desde la tablet. 2. Medir desde la confirmación del servidor hasta que la app lo muestra. 3. Repetir 1000 veces. | 1000 cambios de estado | La app muestra el estado sin recargar; p99 menor o igual a 5 s |
| TC-166 | HU-03 / AC-07 | Resincronizar el estado al reconectar la app | Positivo | Flujo E2E | App de Ana sin red desde las 10:20 mostrando "En lavado"; atención AT-500 | 1. Pasar AT-500 a "En secado" a las 10:25. 2. Restablecer la red de la app a las 10:30. | AT-500; "En secado" | Sin red la app muestra "En lavado" con hora 10:20; al reconectar muestra "En secado" sin recargar y con su hora de actualización |
| TC-167 | HU-03 / AC-08 | Dejar el aviso en AVISO_NO_ENTREGADO si fallan los 3 envíos de SMS | Negativo | Flujo E2E | Permiso push denegado; proveedor de SMS simulado con error; AT-501 "En secado" de Ana Pérez | 1. Guardar "Listo para recoger". 2. Esperar los 2 reintentos del SMS. 3. Consultar la app del cliente. | AT-501; celular 987654321 | Hay 3 envíos de SMS fallidos; el aviso queda en AVISO_NO_ENTREGADO; la atención sigue en "Listo para recoger" y la app la muestra con su hora de actualización |
| TC-168 | HU-03 / AC-08 | Marcar en caja "⚠ Cliente sin notificar" | Positivo | Flujo E2E | AT-501 con AVISO_NO_ENTREGADO y AT-502 con aviso entregado, ambas en "Listo para recoger"; cajero autenticado | 1. Abrir la lista de cobros en la tablet de caja. | AT-501 (placa ABC-123); AT-502 (placa XYZ-789) | AT-501 muestra "⚠ Cliente sin notificar" y AT-502 no la muestra |
| TC-169 | HU-03 / AC-08 | Quitar la marca al cobrar | Positivo | Flujo E2E | AT-501 Sedán Básico con AVISO_NO_ENTREGADO y la marca "⚠ Cliente sin notificar"; cajero autenticado | 1. Pagar AT-501. | Recibido 15.00 | Pago "Pagado"; atención "Cerrado"; la marca desaparece |
| TC-170 | HU-03 / AC-08 | Quitar la marca cuando el cajero confirma que avisó al cliente | Positivo | EP | AT-501 con AVISO_NO_ENTREGADO y la marca "⚠ Cliente sin notificar"; cajero autenticado | 1. Confirmar que avisó al cliente en persona. | AT-501 | La marca desaparece; la atención sigue en "Listo para recoger" y el cobro en "Pendiente" |
| TC-171 | HU-03 / AC-09 | Medir el SLA del push solo con la tablet sincronizada | Negativo | Tabla de Decisión | Tablet del lavador sin red; push permitido; atención AT-503 "En secado" | 1. Guardar "Listo para recoger" sin red. 2. Restablecer la red a las 10:40:00. 3. Medir el push. | AT-503 | No se envía ningún aviso antes de sincronizar; el servidor confirma el cambio a las 10:40:00 y el proveedor acepta el push en 5 s o menos desde esa confirmación |

#### HU-04: Atención de lavados (lavador)

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-133 | HU-04 / AC-08 | Descartar un cambio offline que genera conflicto | Negativo | Transición de estados | Tablet sin red con "En lavado" guardado; el administrador ya corrigió la atención en el servidor | 1. Restablecer la conexión. | Cambio local "En lavado" con version 1; servidor en version 2 | El servidor responde HTTP 409; se descarta el cambio local y la tablet muestra el estado vigente |
| TC-172 | HU-04 / AC-09 | Rechazar el cambio de una atención "Cerrado" o "No asistió" | Negativo | Tabla de Decisión | Lavador Juan Quispe con AT-600 "Cerrado" y AT-601 "No asistió" asignadas a él | 1. Guardar "En lavado" en AT-600. 2. Guardar "En lavado" en AT-601. | AT-600; AT-601 | HTTP 403 en ambos; los estados no cambian |
| TC-173 | HU-04 / AC-10 | Mostrar la atención al lavador cuando recepción confirma el ingreso | Positivo | Flujo E2E | Juan Quispe con su lista abierta en la tablet; reserva SUV Completo de las 10:00 asignada a él; reloj 09:58 | 1. La recepcionista escanea el QR y guarda la placa. 2. Observar la lista de Juan sin recargar. | Placa ABC-123 | La lista de Juan muestra 1 atención "En espera" con "SUV" y "Completo" en 5 s o menos, sin recargar (mismo plazo de TC-035) |

#### HU-05: Ingreso y daños previos (checklist)

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-134 | HU-05 / AC-05 | Rechazar placa con formato inválido y pasar a mayúsculas | Negativo | EP | Dos QR válidos de reservas de las 10:00, sin atención; reloj en 09:55 | 1. Ejecutar una iteración independiente por dato, cada una con su propio QR escaneado. 2. Registrar el veredicto de cada iteración. | [1] abc-123; [2] AB#-123 | [1]: HTTP 201 con placa "ABC-123". [2]: HTTP 422 y "Placa con formato inválido" |
| TC-136 | HU-05 / AC-06 | Impedir alterar las notas guardadas | Negativo | Pruebas de seguridad | Ingreso guardado con nota | 1. Intentar editar la nota. 2. Intentar eliminarla. | Nota "Rayón puerta izquierda" | HTTP 403 o 405 en ambos; la nota no cambia |
| TC-174 | HU-05 / AC-08 | Buscar la reserva por el documento del cliente | Positivo | Flujo E2E | Reserva de las 10:00 de Ana Pérez con QR ilegible; recepcionista DNI 40112277 autenticado; reloj 09:55 | 1. Buscar manualmente por documento. 2. Seleccionar la reserva. 3. Guardar la placa. | DNI 45678912; placa ABC-123 | Se encuentra la reserva; la atención queda "En espera"; la búsqueda manual queda registrada con el usuario 40112277 |
| TC-175 | HU-05 / AC-08 | Aplicar la ventana del QR a la búsqueda manual | Límite | BVA | Cuatro reservas de clientes distintos, una por franja, sin atención: 10:00 (DNI 45678912), 11:00 (71234567), 12:00 (71234568) y 15:00 (71234569) | 1. Con el reloj en 09:44 buscar y guardar la reserva de las 10:00. 2. Con el reloj en 10:45 hacerlo con la de las 11:00. 3. Con el reloj en 12:10 hacerlo con la de las 12:00. 4. Con el reloj en 15:11 hacerlo con la de las 15:00. | [1] 10:00 a las 09:44; [2] 11:00 a las 10:45; [3] 12:00 a las 12:10; [4] 15:00 a las 15:11; placa ABC-123 | [1] y [4]: HTTP 422 "QR fuera del horario de atención"; [2] y [3]: HTTP 200 y atención "En espera" |
| TC-176 | HU-05 / AC-09 | Rechazar el reescaneo fuera de la ventana tras un ingreso no guardado | Negativo | BVA | Reserva de las 10:00 con QR Q1 sin usar; tablet con conexión | 1. Escanear Q1 a las 09:58. 2. Cerrar la app sin guardar el ingreso. 3. Reescanear Q1 a las 10:11. | Q1 | El reescaneo da HTTP 422 "QR fuera del horario de atención" y no se crea atención |
| TC-177 | HU-05 / AC-10 | Rechazar un ingreso sin reserva de la aplicación | Negativo | EP | Cliente con DNI 71234570 sin reservas; recepcionista autenticado | 1. Buscar manualmente por documento. 2. Intentar crear la atención por API sin reserva. | DNI 71234570; placa ABC-123 | La búsqueda no encuentra reservas; la API responde HTTP 422 y no se crea atención |

#### HU-06: Cálculo de tarifas y cobro

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-137 | HU-06 / AC-06 | Reimprimir la boleta sin anular el pago | Positivo | EP | Pago registrado y la impresión falló | 1. Solicitar la reimpresión de la boleta. | Atención pagada S/ 40.00 | La boleta se emite otra vez con el mismo número; el pago sigue "Pagado" y no se duplica |
| TC-138 | HU-06 / AC-07, AC-11 | Rechazar el cobro sin conexión y cobrar al volver la red | Negativo | EP | Atención "Listo para recoger"; caja sin conexión | 1. Presionar "Pagar" sin conexión. 2. Restablecer la red. 3. Presionar "Pagar" y confirmar. | Total 40.00; recibido 50.00 | Sin red: no se registra el pago, se muestra "No se encuentra conectado a una red" y sigue "Pendiente"; con red: el pago queda "Pagado", se emite 1 boleta y la atención pasa a "Cerrado" |
| TC-178 | HU-06 / AC-08 | Ubicar la atención a cobrar por placa y hora de reserva | Positivo | EP | Cajero autenticado; AT-700 (placa ABC-123, reserva 10:00) y AT-701 (placa XYZ-789, reserva 11:00) en "Listo para recoger" | 1. Buscar por placa y hora de AT-700. 2. Buscar por la placa de AT-701 con la hora 10:00. | ABC-123 y 10:00; XYZ-789 y 10:00 | La 1.ª búsqueda devuelve solo AT-700 con su monto; la 2.ª no devuelve resultados porque la hora no coincide |
| TC-179 | HU-06 / AC-09 | Emitir la boleta con todos sus datos | Positivo | Flujo E2E | AT-702 SUV Completo "Listo para recoger" de Ana Pérez (DNI 45678912, placa ABC-123, reserva 10:00); cajero autenticado | 1. Pagar con el efectivo recibido. 2. Abrir la boleta. | Recibido 50.00 | La boleta incluye número correlativo, fecha y hora, DNI 45678912, placa ABC-123, SUV, Completo, total 40.00, recibido 50.00 y vuelto 10.00 |
| TC-180 | HU-06 / AC-09 | Numerar las boletas de forma correlativa sin repetir | Positivo | Flujo E2E | AT-703 Sedán Básico y AT-704 Sedán Completo "Listo para recoger"; 2 tablets de caja | 1. Cobrar AT-703 en la caja 1 y AT-704 en la caja 2 a la vez. | Recibido 15.00 y 30.00 | Se emiten 2 boletas con números consecutivos distintos (N y N+1), sin repetidos |
| TC-181 | HU-06 / AC-10 | Cancelar el diálogo de pago sin registrar el cobro | Negativo | EP | AT-705 Sedán Básico "Listo para recoger"; cajero autenticado | 1. Presionar "Pagar". 2. Cancelar el diálogo de confirmación. | Recibido 20.00 | No se registra ningún pago; el cobro sigue "Pendiente" y la atención "Listo para recoger"; no hay boleta |
| TC-182 | HU-06 / AC-11 | Registrar la incidencia por caída superior a 5 minutos sin autorizar la entrega | Negativo | Flujo E2E | AT-706 Sedán Básico "Listo para recoger"; caja sin red durante 6 minutos; administrador autenticado | 1. El cajero avisa al administrador. 2. El administrador registra la incidencia. 3. El administrador intenta cerrar AT-706 sin pago. | Motivo "Caída de internet 6 min" | La incidencia queda registrada con usuario y hora; el cierre sin pago se rechaza con HTTP 409; AT-706 sigue "Listo para recoger" y el cobro "Pendiente" |
| TC-184 | HU-06 / AC-12 | Mantener el pago si falla la emisión de la boleta | Negativo | Flujo E2E | AT-707 Sedán Completo "Listo para recoger"; servicio de boleta simulado con error | 1. Pagar y confirmar. 2. Consultar el pago y la atención. 3. Intentar pagar otra vez. | Recibido 30.00 | El pago queda "Pagado" y la atención "Cerrado"; la boleta queda pendiente de reimpresión; el segundo intento da HTTP 409 ORDER_ALREADY_PAID |

#### HU-07: Reporte de ingresos y comisiones

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-139 | HU-07 / AC-03 | Validar el rango máximo de 31 días | Límite | BVA | Hoy 2026-12-10; administrador autenticado | 1. Consultar 2026-11-09 a 2026-12-09 (31 días). 2. Consultar 2026-11-08 a 2026-12-09 (32 días). | [1] 2026-11-09 a 2026-12-09; [2] 2026-11-08 a 2026-12-09 | [1] HTTP 200; [2] HTTP 422 y no se genera reporte |
| TC-140 | HU-07 / AC-05 | Redondear la comisión a 2 decimales (mitad hacia arriba) | Límite | BVA | Acceso a la función de cálculo de comisión (prueba de unidad o endpoint interno); con las 6 tarifas vigentes el resultado siempre tiene 2 decimales, por lo que se usan precios sintéticos | 1. Calcular la comisión de cada precio sintético. 2. Registrar el veredicto de cada iteración. | [1] Sedán 10.05 (1.005); [2] SUV 33.33 (3.9996); [3] Camioneta 10.10 (1.515); [4] SUV 20.00 (2.40) | [1] 1.01; [2] 4.00; [3] 1.52; [4] 2.40; todas con 2 decimales |
| TC-185 | HU-07 / AC-06 | Agrupar los pagos por día en hora de Perú | Límite | BVA | Reloj 2026-12-11 08:00; pagos de Juan Quispe: Sedán Básico 15.00 el 2026-12-09 a las 23:59 (hora Perú) y Sedán Básico 15.00 el 2026-12-10 a las 00:00 | 1. Generar del 2026-12-09 al 2026-12-10. | Rango 2026-12-09 a 2026-12-10 | El 2026-12-09 muestra 15.00 con 1 atención; el 2026-12-10 muestra 15.00 con 1 atención; total 30.00 |
| TC-186 | HU-07 / AC-07 | Mostrar la cantidad de atenciones pagadas por lavador | Positivo | Flujo E2E | El 2026-12-09 Juan Quispe cobró Sedán Básico 15.00, Sedán Completo 30.00 y Camioneta Completo 50.00; Luis Rojas (inactivo) cobró SUV Básico 20.00 | 1. Generar del 2026-12-09 al 2026-12-09. | Rango 2026-12-09 | Juan Quispe: 3 atenciones, ventas 95.00 y comisión 12.00; Luis Rojas: 1 atención, ventas 20.00 y comisión 2.40 |
| TC-187 | HU-07 / AC-08 | Respetar la hora de corte del reporte | Negativo | Flujo E2E | 3 pagos hasta las 10:00 el 2026-12-10 por 30.00, 40.00 y 20.00 | 1. Generar el reporte a las 10:00:00. 2. Registrar un pago de 15.00 a las 10:00:30. 3. Revisar el reporte ya generado. 4. Generar el reporte otra vez. | Corte 2026-12-10 10:00:00 | El 1.er reporte indica la hora de corte 2026-12-10 10:00:00 y los totales por paquete, lavador y día suman 90.00 sin incluir el pago de las 10:00:30; el 2.º reporte muestra 105.00 |
| TC-188 | HU-07 / AC-09 | Deshabilitar "Generar" y mostrar "Reintente" si no hay respuesta en 15 s | Negativo | Flujo E2E | Administrador autenticado; servicio de reportes simulado sin respuesta | 1. Presionar "Generar" y tocarlo de nuevo. 2. Esperar 15 s. | Rango 2026-12-01 a 2026-12-09 | El botón queda disabled durante la consulta y solo se envía 1 petición; a los 15 s se muestra "Reintente" y ningún dato cambia |
| TC-203 | HU-07 / AC-03 | Rechazar fechas futuras en el reporte | Límite | BVA | Hoy 2026-12-10; administrador autenticado | 1. Consultar 2026-12-10 a 2026-12-10 (hoy). 2. Consultar 2026-12-10 a 2026-12-11 (mañana). | [1] fin 2026-12-10; [2] fin 2026-12-11 | [1] HTTP 200 con los pagos de hoy; [2] HTTP 422 y no se genera reporte |
| TC-204 | HU-01 / AC-07 | Permitir el inicio de sesión de un cliente desde un dispositivo no reconocido | Positivo | EP | Cliente DNI 45678912 con clave Lava@202; el celular y el navegador de PC no están registrados como tablets del carwash | 1. Iniciar sesión desde el celular personal. 2. Cerrar sesión e iniciar desde el navegador de una PC. | DNI 45678912; clave Lava@202 | Ambos ingresos dan HTTP 200 y se crea la sesión; no hay HTTP 403 (la restricción de tablets excluye a los clientes) |
| TC-205 | HU-08 / AC-16 | Bloquear el ingreso de recepcionista, cajero y administrador desde una tablet no reconocida | Negativo | EP | Recepcionista, cajero y administrador activos con clave vigente; el equipo T-99 no está registrado; tablet TAB-01 registrada | 1. Iniciar sesión como recepcionista desde T-99. 2. Repetir como cajero. 3. Repetir como administrador. 4. Iniciar sesión como administrador desde TAB-01. | Recepcionista DNI 40112277; cajero DNI 40112288; administrador DNI 40112299; equipos T-99 y TAB-01 | Pasos 1 a 3: HTTP 403 y no se crea sesión; paso 4: HTTP 200 |
| TC-206 | HU-05 / AC-08 | Elegir la reserva correcta cuando el cliente tiene dos a la misma hora | Positivo | Flujo E2E | Ana Pérez (DNI 45678912) con dos reservas de las 2026-12-15 10:00 (R-410 Sedán Básico con Juan Quispe y R-411 SUV Completo con Luis Rojas); QR ilegibles; recepcionista autenticada; reloj 09:55 | 1. Buscar manualmente por documento. 2. Seleccionar R-411. 3. Guardar la placa. 4. Consultar R-410. | DNI 45678912; placa ABC-123 | La búsqueda lista las 2 reservas con su servicio y lavador; solo R-411 queda "En espera" con su lavador; R-410 sigue sin atención y con su QR disponible |
| TC-207 | HU-01 / AC-06 | Devolver la respuesta original si el registro se procesó y la respuesta se perdió | Negativo | Flujo E2E | DNI 45678912 sin registrar; el servicio confirma el registro pero la respuesta no llega al cliente | 1. Completar el formulario y presionar "Registrar". 2. Esperar el error por tiempo de espera. 3. Reintentar con la misma clave. | idempotency_key K-9002; DNI 45678912; Ana; Pérez Soto; celular 987654321; ana.perez@dominio.com; clave Lava@202 | El 1.er intento muestra "Error al registrar, vuelva a intentarlo"; el reintento devuelve la respuesta original HTTP 201 "Registro exitoso" (no HTTP 409 "Usuario se encuentra registrado"); existe 1 sola cuenta |
| TC-208 | HU-06 / AC-04 | Emitir la boleta con documento Carnet de Extranjería | Positivo | Flujo E2E | AT-703 Sedán Básico "Listo para recoger" de un cliente con CE 001234567 (placa XYZ-789); cajero autenticado | 1. Pagar con el efectivo recibido. 2. Abrir la boleta. | CE 001234567; recibido 30.00; total 25.00 | La boleta muestra el documento "CE 001234567" completo, con los ceros a la izquierda, placa XYZ-789, total 25.00, recibido 30.00 y vuelto 5.00 |
| TC-209 | HU-02 / AC-13 | Rechazar la reversión de "No asistió" hecha por un rol distinto del administrador | Negativo | EP | Reserva R-300 de las 2026-12-15 10:00 en "No asistió"; recepcionista y cajero autenticados; reloj 10:12 | 1. La recepcionista intenta revertir R-300. 2. El cajero intenta revertir R-300. 3. Escanear el QR de R-300 a las 10:13. | Reserva R-300; reversión a las 10:12; escaneo a las 10:13 | Pasos 1 y 2: HTTP 403; R-300 sigue en "No asistió"; paso 3: el escaneo es rechazado ("QR no disponible", HTTP 422) |

#### HU-08: Alta y bajas de usuarios y roles

| ID | Trazabilidad | Título | Tipo | Técnica | Precondiciones | Pasos | Datos de Entrada | Resultado Esperado |
|---|---|---|---|---|---|---|---|---|
| TC-141 | HU-08 / AC-09 | Vencer la clave temporal a las 48 horas | Límite | BVA | Trabajador con clave temporal sin usar; reloj controlado | 1. Iniciar sesión a las 48 h 00 min. 2. Iniciar sesión pasadas 48 h 01 min. | Clave temporal vigente | Paso 1: HTTP 200 con cambio obligatorio. Paso 2: HTTP 401 y el administrador debe restablecerla |
| TC-142 | HU-08 / AC-10 | Reenviar los accesos si falla el correo | Negativo | EP | Servicio de correo caído | 1. Registrar un lavador. 2. Restablecer el correo. 3. Reenviar la invitación. | DNI 40112233 | Usuario creado con invitación "PENDIENTE_ENVIO"; tras reenviar se envía 1 correo |
| TC-143 | HU-08 / AC-11 | Revocar una tablet reconocida | Negativo | Pruebas de seguridad | Trabajador con sesión desde una tablet reconocida | 1. El trabajador mantiene su sesión abierta (token T1). 2. El administrador revoca la tablet. 3. Con T1 hacer una petición. 4. Intentar ingresar de nuevo desde la tablet. | Tablet T-01; token T1 | HTTP 401 con T1 al instante; HTTP 403 al ingresar y no se crea sesión |
| TC-189 | HU-08 / AC-12 | Bloquear al trabajador tras 3 intentos fallidos | Límite | BVA | Cajeros activos con clave propia Caja@26: DNI 40112266 y DNI 40112267; tablet reconocida | 1. Con 40112266 fallar 2 veces y luego iniciar con la clave correcta. 2. Con 40112267 fallar 3 veces y luego iniciar con la clave correcta. | Clave errada Caja@99; clave correcta Caja@26 | [1] HTTP 200 y el contador vuelve a 0; [2] HTTP 423 "Cuenta bloqueada. Vuelve a intentarlo en 1 hora" aunque la clave sea correcta |
| TC-190 | HU-08 / AC-12 | Desbloquear al trabajador restableciendo su clave | Positivo | Flujo E2E | Cajero DNI 40112267 bloqueado; administrador autenticado | 1. El administrador restablece la clave. 2. El cajero inicia sesión con la clave temporal e intenta invocar caja. 3. El cajero guarda su clave nueva. 4. El cajero inicia sesión con la clave anterior Caja@26. | Clave nueva Caja@27 | El ingreso con la temporal solo permite cambiar la clave (HTTP 403 PASSWORD_CHANGE_REQUIRED en otras acciones); luego accede con Caja@27; Caja@26 ya no funciona; el contador vuelve a 0 |
| TC-191 | HU-08 / AC-13 | Rechazar como trabajador el documento de un cliente | Negativo | EP | Cliente Ana Pérez (DNI 45678912) registrado; administrador autenticado | 1. Registrar un trabajador con ese DNI y rol Cajero. | DNI 45678912; Rosa; Díaz Vega; rosa.diaz@dominio.com; rol Cajero | HTTP 409; "Usuario se encuentra registrado"; no se crea el usuario ni se envía correo; la cuenta del cliente no cambia |
| TC-192 | HU-08 / AC-14 | Revertir la baja completa si falla la reasignación | Negativo | Flujo E2E | Juan Quispe sin autos pendientes y con reservas futuras a las 10:00 y a las 11:00; Luis Rojas libre en ambas franjas; falla simulada al reasignar la 2.ª | 1. Dar de baja a Juan Quispe. | Juan Quispe | La operación falla (HTTP 5xx); Juan sigue "Activo" con sus sesiones; ambas reservas siguen asignadas a Juan con sus QR; no se envía ninguna notificación |
| TC-193 | HU-08 / AC-15 | Corregir la atención a un estado anterior con registro y aviso | Positivo | Flujo E2E | AT-800 de Ana Pérez en "En secado"; administrador autenticado; push permitido | 1. Llevar AT-800 a "En lavado" con motivo. 2. Consultar el registro de correcciones y el push. | AT-800; motivo "Error del lavador" | HTTP 200; AT-800 queda "En lavado"; el registro guarda el administrador, la fecha-hora y el motivo; el cliente recibe "Tu atención fue actualizada a 'En lavado'." |
| TC-194 | HU-08 / AC-15 | Notificar de nuevo al volver a "Listo para recoger" tras una corrección | Positivo | Flujo E2E | AT-801 en "Listo para recoger" con el aviso ya enviado; administrador y lavador asignado autenticados | 1. El administrador corrige AT-801 a "En secado". 2. El lavador guarda "Listo para recoger". | AT-801; motivo "Marcado antes de tiempo" | El cliente recibe 1 aviso de corrección y un 2.º aviso de "Listo para recoger" (2 avisos de finalización en total) |
| TC-195 | HU-08 / AC-15 | Rechazar la corrección de una atención "Cerrado" o hacia un estado posterior | Negativo | Tabla de Decisión | AT-802 en "Cerrado" y AT-803 en "En lavado"; administrador autenticado | 1. Corregir AT-802 a "En secado". 2. Corregir AT-803 a "Listo para recoger". | AT-802; AT-803; motivo "Prueba" | HTTP 409 en ambos; los estados no cambian y no se registra ninguna corrección |
| TC-196 | HU-08 / AC-15 | Denegar la corrección a otros roles y exigir motivo | Negativo | Tabla de Decisión | AT-804 en "En secado"; usuarios cajero, lavador asignado y administrador autenticados | 1. El cajero y el lavador intentan corregir AT-804. 2. El administrador corrige AT-804 sin motivo. | AT-804 a "En lavado"; motivo vacío | HTTP 403 para el cajero y el lavador; HTTP 422 sin motivo; AT-804 sigue "En secado" |
| TC-197 | HU-08 / AC-16 | Registrar una tablet reconocida | Positivo | Flujo E2E | Administrador autenticado; tablet TAB-05 no registrada; lavador Juan Quispe activo | 1. Iniciar sesión con Juan desde TAB-05. 2. El administrador registra TAB-05. 3. Iniciar sesión otra vez desde TAB-05. | TAB-05; DNI 40112233 | Antes de registrarla HTTP 403; después HTTP 200 |
| TC-198 | HU-08 / AC-16 | Denegar el registro de tablets a otros roles | Negativo | Tabla de Decisión | Usuarios cajero y recepcionista autenticados; tablet TAB-06 no registrada | 1. Invocar el registro de TAB-06 con cada rol. | TAB-06 | HTTP 403 en ambos; TAB-06 no queda reconocida |
| TC-199 | HU-08 / AC-16 | Crear los 2 primeros administradores y la primera tablet en la carga inicial | Positivo | Flujo E2E | Base de datos vacía | 1. Ejecutar la carga inicial. 2. Consultar los administradores y las tablets. 3. Ejecutar la carga inicial otra vez. | Carga inicial | Existen 2 administradores "Activo" con clave temporal de cambio obligatorio y 1 tablet reconocida; la 2.ª ejecución no duplica nada |
| TC-200 | HU-08 / AC-01 | Crear un solo usuario ante doble toque en "Registrar" | Negativo | Flujo E2E | DNI 40113344 sin registrar; administrador autenticado | 1. Completar el alta. 2. Presionar "Registrar" 2 veces seguidas. | idempotency_key K-8001; DNI 40113344; rol Recepcionista; correo recep2@dominio.com | El botón queda disabled; existe 1 usuario y se envía 1 correo; ambas peticiones devuelven la respuesta original |
| TC-201 | HU-08 / AC-09 | Generar la clave temporal de 8 caracteres alfanuméricos | Positivo | EP | DNI 40113360 a 40113379 sin registrar; administrador autenticado | 1. Dar de alta 20 cajeros, uno por DNI. 2. Leer la clave temporal de cada correo. | DNI 40113360 a 40113379; rol Cajero | Cada clave tiene 8 caracteres, solo letras y números; las 20 claves son distintas |
| TC-202 | HU-08 / AC-12 | Mantener el bloqueo del trabajador pasada 1 hora | Negativo | BVA | Cajero DNI 40112267 (clave Caja@26) bloqueado a las 08:00 tras 3 intentos fallidos; reloj controlado; tablet reconocida | 1. Con el reloj en 09:00:01 iniciar sesión con la clave correcta. 2. Con el reloj en 2026-12-18 08:00 iniciar sesión con la clave correcta. | DNI 40112267; clave Caja@26 | [1] y [2]: HTTP 423 "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"; el bloqueo no vence con el tiempo y solo se levanta al restablecer la clave el administrador |

### E. Correcciones de la reevaluación RBT (2026-12-17)

| Caso | Cambio | Motivo |
|---|---|---|
| TC-052 | Verifica también el mensaje "QR fuera del horario de atención" y que el QR no se consume | Absorbe a TC-135, que repetía las mismas fronteras. Debe reejecutarse. |
| TC-135 | Eliminado | Duplicado de TC-052 |
| TC-128 | Pasos y datos limitados a la franja de las 15:00 con el reloj en 12:00 y 12:01 | Los pasos citaban franjas inexistentes o pasadas |
| TC-139 | Solo el rango máximo de 31 días | Mezclaba dos reglas y un paso sin fecha de inicio |
| TC-203 | Nuevo: fechas futuras (hoy se acepta, mañana se rechaza) | Regla separada de TC-139 |
| TC-140 | Usa precios sintéticos con redondeo mitad hacia arriba | Las 6 tarifas no producen redondeo, así que el caso no detectaba el defecto |
| TC-054, TC-053, TC-044 | Alineados con la HU (L142, L158, L159): el guardado simultáneo crea la atención única, el QR usado da HTTP 422 y salir de "Cerrado" o "No asistió" lo cubren TC-172 y TC-195 | Contradecían la HU vigente |
| TC-175, TC-129 | Una reserva por franja en TC-175 (máximo 3 por franja); TC-129 pasa a verificar que se ofrece otra franja con un solo lavador activo | Precondiciones imposibles |
| TC-134, TC-032, TC-161, TC-143, TC-173, TC-128 | Un QR por iteración; el estado "En espera" se verifica al guardar; se agrega la revocación inmediata de la sesión, el plazo de 5 s y un lavador distinto en el paso 2 | Podían dar un veredicto falso |
| TC-036, TC-080, TC-153, TC-164, TC-165 | Los SLA se escriben "5 s", "2 s" y "3 s" en lugar de "5.000 s" | Notación ambigua |
| TC-070, TC-092, TC-190, TC-201 | Código y mensaje de la HU; la acción que prueba el 403; 20 claves en vez de 2 | Oráculo flojo |
| TC-154, TC-156, TC-183 | Eliminados: TC-125, TC-020 y TC-138 absorben sus pasos | Duplicados |
| TC-204 a TC-209 | Nuevos: cliente desde un dispositivo no reconocido (G-10), búsqueda manual con 2 reservas a la misma hora (G-11), respuesta perdida tras registrar (G-12), recepción, caja y administrador desde tablet no reconocida (G-13), boleta con CE (G-14) y reversión de "No asistió" por un rol sin permiso (G-15) | Huecos de cobertura |
