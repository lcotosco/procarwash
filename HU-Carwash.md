# Sistema de Gestión Integral para Lavado de Carros (Car Wash)

## 1. Resumen
Solución diseñada para digitalizar, optimizar y controlar la operación diaria del negocio, mejorando la experiencia del cliente y maximizando la rentabilidad operativa.

Centralizar la administración de reservas, el control operativo en pista (entrada y salida de autos), la facturación y el análisis financiero en una única plataforma, eliminando los cuellos de botella, las pérdidas por errores manuales y la incertidumbre en los tiempos de atención.

La implementación de esta plataforma transforma un servicio tradicional en una operación escalable y basada en datos. Proporciona a la gerencia visibilidad inmediata sobre los ingresos diarios, los servicios más rentables y la capacidad instalada, facilitando la toma de decisiones estratégicas para el crecimiento del negocio.

## 2. Reglas de negocio
* Los tipos de vehículos permitidos son sedán, SUV y camionetas de todas las marcas.
* La comisión del lavador es del 10% para vehículo sedán, 12% para SUV y 15% para camioneta. Se calcula sobre el precio pagado, se redondea a 2 decimales (mitad hacia arriba) y se paga al lavador asignado de la reserva.
* El precio disponible de cada lavado básico: sedán (S/ 15.00), SUV (S/ 20.00), camioneta (S/ 25.00).
* El precio disponible de cada lavado completo: sedán (S/ 30.00), SUV (S/ 40.00), camioneta (S/ 50.00).
* La atención solo es con reserva generada por la aplicación móvil.
* El método de pago solo es en efectivo. No se puede anular un pago.
* No aplica cambios de tarifa ni cupones de descuento.
* Solo se podrán registrar clientes con DNI (8 dígitos) o Carnet de Extranjería (9-12 caracteres). Un documento de trabajador (activo o inactivo) no puede registrarse como cliente: se muestra 'Usuario se encuentra registrado' (HTTP 409). Un documento de cliente tampoco puede darse de alta como trabajador.
* La unicidad es por tipo y número de documento registrado.
* Los trabajadores deben ingresar al aplicativo desde las tablets del carwash. No se podrá acceder desde otro dispositivo no reconocido. Se excluye a los clientes. Las tablets reconocidas las registra y revoca el administrador.
* Un trabajador solo puede tener un solo rol.
* Recuperar contraseña solo aplica a los clientes.
* Por atención pagada se emite una única boleta de pago. No se entrega el auto sin realizar el pago. No hay anulación de pago por servicio contratado.
* La atención inicia cuando un cliente tiene agendada una reserva. Al acercarse al carwash, el recepcionista escanea el QR brindado por el cliente para dar veracidad y procede con el llenado de los datos del vehículo y toma de fotografía. Una vez finalizado, el lavador toma el vehículo e inicia el proceso de lavado. Al terminar, el cliente recibe una notificación al móvil y podrá acercarse a la caja para realizar el pago por el servicio correspondiente. Una vez realizado el pago se finaliza la atención de la reserva.
* Todo botón de acción crítica (registrar, reservar, guardar, pagar, generar) queda deshabilitado (`disabled`) mientras la petición está en curso y envía un `idempotency_key`: una repetición con la misma clave devuelve la respuesta original y no duplica la operación.

---

## 3. Requerimientos del sistema

### 3.1. Requerimientos funcionales
* **RF-00:** El sistema debe autenticar a clientes y trabajadores por tipo y número de documento y contraseña, y gestionar el alta, baja y rol de los trabajadores.
* **RF-01:** El sistema debe permitir a los clientes crear, consultar, modificar y cancelar reservas desde la aplicación móvil seleccionando el tipo de vehículo, el paquete de lavado, una franja horaria disponible y un lavador disponible. Solo están permitidas 3 reservas por cada horario disponible (ejemplo: 9am - 10am).
* **RF-02:** El sistema debe gestionar el ciclo de vida del servicio en pista y reflejar el avance en tiempo real en la aplicación del cliente.
* **RF-03:** El sistema debe ofrecer un módulo de recepción (checklist de entrada) en tablet para documentar el estado físico exterior del vehículo antes de iniciar el servicio.
* **RF-04:** El sistema debe calcular de manera automática el importe total a cobrar por cada servicio realizado, eliminando cálculos manuales en caja.
* **RF-05:** El sistema debe consolidar la información de ventas diarias y productividad operativa (atenciones pagadas por lavador) para el cuadre de caja y el pago de incentivos al personal.

### 3.2. Requerimientos no funcionales
* **RNF-01:** El sistema debe gestionar transacciones concurrentes mediante bloqueos optimistas o pesimistas en base de datos y restricciones de unicidad para evitar condiciones de carrera (último cupo, mismo lavador, doble pago, documento duplicado).
* **RNF-02:** El módulo operativo en tablet (recepción y actualización de estados) debe seguir operando ante intermitencias o caídas temporales de conexión a internet en la zona de lavado, con una cola local **persistente** (sobrevive al cierre de la app) y ordenada. El escaneo del QR y el cobro en caja son la excepción: requieren conexión a internet.
* **RNF-03:** El servicio de mensajería y eventos en tiempo real debe mantener una latencia menor o igual a 5 segundos (p99), medida desde que el cambio se confirma en el servidor hasta que el proveedor de notificación o la app del cliente lo recibe.
* **RNF-04:** Cada acción se autoriza por rol en el servidor, las contraseñas se almacenan cifradas con hash y las fotografías, notas y pagos guardados no pueden editarse ni eliminarse.

---

## 4. Historias de Usuarios

### 4.1. Módulo del Cliente (App Móvil)

#### HU-01: Registro seguro e inicio de sesión
* **Como** cliente nuevo,
* **Quiero** crear una cuenta e iniciar sesión con tipo de documento, número de documento y contraseña,
* **Para** realizar reservas de lavado de auto de forma única y segura.

**Trazabilidad:** RF-00, RNF-01, RNF-04. **Rendimiento:** registro e inicio de sesión p95 ≤ 2 s.

**Criterios de aceptación:**

*A. Registro*
* Si el cliente es nuevo, puede presionar en "Crear cuenta" y debe completar: tipo de documento, número de documento, nombre(s), apellidos, celular (9 dígitos que inicia en 9), correo válido y una contraseña. El cliente debe visualizar junto al campo los requisitos de la contraseña y cuáles ya cumple.
* Contraseña: mínimo 6 y máximo 8 caracteres; debe incluir letras, al menos 1 número y al menos 1 carácter especial. Si no cumple los requisitos se muestra "Contraseña no cumple formato" (HTTP 422). No hay doble autenticación ni factor adicional.
* DNI: 8 dígitos. CE: 9 a 12 caracteres. Unicidad por (tipo, número).
* Longitud máxima de nombre, apellidos y correo: 60 caracteres cada uno. El correo debe tener formato válido (`usuario@dominio`).
* Al presionar "Registrar" se muestra "Registro exitoso" (HTTP 201). Si se presiona más de una vez o se envía la petición desde varios dispositivos, se considera siempre la primera petición (`idempotency_key` + índice único sobre (tipo, número)). Si el servicio no responde, se muestra "Error al registrar, vuelva a intentarlo" y el reintento con la misma clave no crea una segunda cuenta.
* No se puede registrar más de una vez el mismo (tipo, número) ni usar el mismo correo en más de un registro: en ambos casos se muestra "Usuario se encuentra registrado" (HTTP 409).

*B. Inicio de sesión*
* Para iniciar sesión se ingresa tipo de documento, número de documento y contraseña.
* Tras 3 intentos fallidos consecutivos, el siguiente intento muestra "Cuenta bloqueada. Vuelve a intentarlo en 1 hora" (HTTP 423) y el bloqueo dura 1 hora. Un inicio de sesión exitoso reinicia el contador. El bloqueo se levanta antes de 1 hora si el cliente cambia su contraseña con el enlace de recuperación. Al bloquearse la cuenta se envía un correo al cliente.
* Si el inicio de sesión falla, el mensaje no indica qué dato es incorrecto.

*C. Recuperar contraseña*
* El cliente ingresa su correo y recibe un enlace de un solo uso, válido por 15 minutos (inclusive), para crear una contraseña nueva que cumple la misma política del registro.
* Si el enlace ya fue utilizado o venció se muestra "Enlace caducado y/o utilizado" (HTTP 410) con la opción de solicitar otro.
* Esté o no registrado el correo, siempre se muestra "Si el correo está registrado, recibirás un enlace" (HTTP 202); no se envía correo si no está registrado.
* Un enlace nuevo anula los anteriores. Máximo 3 solicitudes cada 24 horas; la 4.ª se rechaza (HTTP 429) y el contador se reinicia pasadas las 24 horas.
* Al cambiar la contraseña se cierran las sesiones abiertas del cliente. Si el servicio de correo falla, la solicitud se reintenta y el cliente ve el mismo mensaje genérico.

#### HU-02: Gestión de reservas y control de capacidad
* **Como** cliente,
* **Quiero** seleccionar el tipo de vehículo, el paquete de lavado, un horario disponible y un lavador disponible,
* **Para** obtener un código QR de confirmación y asegurar mi atención.

**Trazabilidad:** RF-01, RNF-01, RNF-04. **Rendimiento:** crear y modificar p95 ≤ 3 s.
> *Refinamiento:* historia candidata a dividirse en (a) crear/consultar, (b) modificar/cancelar y (c) inasistencia; los bloques A, B y C siguientes ya están separados para esa división.

**Criterios de aceptación:**

*A. Crear y consultar*
* El cliente inicia sesión (HU-01) para reservar. La reserva se confirma cuando se genera el QR de atención; el QR es un token firmado, de un solo uso, que identifica una única reserva.
* Horarios seleccionables (inicio de la franja de 1 hora): 9:00, 10:00, 11:00, 12:00, 15:00, 16:00 y 17:00 (9:00 am a 1:00 pm y 3:00 pm a 6:00 pm).
* La reserva se crea con un mínimo de 3 horas de anticipación (a menos de 3 h se rechaza con HTTP 422).
* Disponibilidad: máximo 3 reservas por franja. Capacidad real de la franja = mínimo(3, lavadores activos libres). Si no hay horario disponible, se puede elegir otra fecha u hora (la franja llena queda inhabilitada).
* El cliente visualiza y selecciona obligatoriamente solo lavadores activos sin asignación en esa franja (se muestra solo el nombre). Un lavador no puede tener dos asignaciones en la misma franja (restricción única por (lavador, franja)). Un lavador "Inactivo" no se ofrece. Puede haber más de 3 lavadores activos, pero cada franja mantiene el máximo de 3 reservas.
* Si hay cupo pero ningún lavador libre: HTTP 409 `NO_WASHER_AVAILABLE`, sin QR, y se ofrece otra franja. Si no se elige lavador: HTTP 422 `WASHER_REQUIRED`.
* Un cliente puede tener como máximo 2 reservas activas para el día del servicio, incluso en la misma hora (la 3.ª: HTTP 409 `DAILY_LIMIT_REACHED`). Cada QR identifica su reserva (hora, vehículo y paquete visibles).
* Si dos clientes toman el último cupo o al mismo lavador a la vez, uno recibe HTTP 201 y el otro HTTP 409 (`SLOT_FULL` / `WASHER_NOT_AVAILABLE`).

*B. Modificar y cancelar*
* Se puede consultar la reserva en todo momento, modificar y cancelar solo hasta 2 horas antes (inclusive; después, HTTP 422).
* Al modificar, el QR anterior queda inválido y se genera uno nuevo; el cambio es atómico (no se pierde el cupo anterior sin obtener el nuevo). Modificar respeta los cupos de la franja, la disponibilidad del lavador y el máximo diario; si se rechaza, la reserva original y su QR siguen vigentes.
* Al cancelar, el QR queda inválido y no se genera otro. Cancelar libera el cupo y no cuenta para el máximo de dos reservas diarias.

*C. Inasistencia*
* Si el QR no se escanea hasta 10 minutos después de la hora reservada (inclusive), la reserva pasa a "No asistió" y el cupo no se vuelve a ofrecer para esa hora. Al cliente se le muestra el estado "No asistió".
* La hora válida es la del servidor. Si el cliente llegó dentro de la ventana y la tablet no tuvo conexión, el administrador puede revertir 'No asistió'. La reserva vuelve a poder escanearse por 10 minutos. El administrador no puede corregir atenciones 'Cerrado'. Para escanear el QR se requiere conexión a internet.

#### HU-03: Actualización de estados y notificación en tiempo real
* **Como** cliente,
* **Quiero** visualizar el avance del lavado en mi pantalla y recibir una alerta cuando termine,
* **Para** acudir a recoger mi vehículo en el momento exacto.

**Trazabilidad:** RF-02, RNF-03, RNF-04.

**Criterios de aceptación:**
* El cliente solo visualiza (solo lectura) los estados de sus propias atenciones: "En espera", "En lavado", "En secado", "Listo para recoger", "Cerrado" y "No asistió".
* Cada cambio de estado se ve en la app sin recargar, en 5 segundos o menos (p99) desde que se guarda en el servidor. Si la app pierde conexión, muestra el último estado con su hora de actualización y se resincroniza al reconectarse.
* Al pasar a "Listo para recoger" se envía una notificación push. SLA: desde que el servidor confirma el cambio hasta que el proveedor de push la acepta ≤ 5 segundos (p99), siempre que la tablet del lavador haya sincronizado el cambio (sin cola offline pendiente). El cliente debe tener permitidas las notificaciones push.
* Se considera que el push falló cuando: el permiso está denegado, el proveedor lo rechaza con error, o no responde en 30 segundos. En cualquiera de esos casos se envía un SMS al celular registrado (sale entre los 30 y 35 segundos si fue por falta de respuesta). El SMS no requiere permiso adicional del móvil. Si el proveedor de SMS falla se reintenta hasta 2 veces.
* El cliente recibe un solo aviso por atención: si ya se envió el SMS, el push que responde tarde no se entrega; un evento procesado dos veces no duplica el aviso (idempotencia por atención).
* Si los 3 envíos del SMS fallan, el aviso queda en estado 'AVISO_NO_ENTREGADO'. La atención sigue en 'Listo para recoger', la app del cliente la muestra con su hora de actualización y la tablet de caja marca la atención con el aviso '⚠ Cliente sin notificar' para avisarle en persona. La marca se quita al cobrar o cuando el cajero confirma que avisó al cliente.

---

### 4.2. Módulo del Lavador (Tablet)

#### HU-04: Atención de lavados de vehículos
* **Como** lavador,
* **Quiero** registrar el avance de mis atenciones asignadas,
* **Para** informar al cliente y que el servicio cuente para mi comisión.

**Trazabilidad:** RF-02, RNF-01, RNF-02, RNF-04.

**Criterios de aceptación:**
* El lavador debe iniciar sesión desde una tablet reconocida del carwash.
* Cada lavador visualiza solo sus atenciones asignadas, con el tipo de vehículo y el paquete de lavado. Si intenta cambiar una atención ajena: HTTP 403 `NOT_ASSIGNED`.
* Estados que puede seleccionar: "En lavado" → "En secado" → "Listo para recoger". "En espera" la asigna el sistema al confirmar el ingreso y "Cerrado" al confirmar el pago.
* Para guardar el cambio debe presionar "Guardar". Los cambios son secuenciales: no se permite saltar un estado (HTTP 409) ni retroceder (HTTP 409). Al guardar se muestra "Se guardó correctamente". Cada guardado lleva un `idempotency_key` único y la `version` de la atención.
* Cuando el recepcionista confirma el ingreso, la atención aparece en la lista del lavador (con refresco automático) y se mantiene el aviso verbal para iniciar el lavado.
* Si se pierde la conexión, el cambio se guarda en una cola local persistente y, al restablecerse, se envía en orden y automáticamente. Si el servidor responde conflicto (HTTP 409, la atención cambió), el cambio local se descarta y se muestra el estado vigente.
* No se puede cambiar el estado de una atención "Cerrado" o "No asistió" (HTTP 403). Un estado marcado por error no se retrocede; lo corrige el administrador.

---

### 4.3. Módulo Recepcionista (Tablet)

#### HU-05: Registro de ingreso y daños previos (Checklist)
* **Como** recepcionista del lavado,
* **Quiero** registrar la placa del vehículo, tomar fotos y anotar rayones o abolladuras existentes al recibirlo,
* **Para** evitar reclamos injustificados por daños que el auto ya tenía.

**Trazabilidad:** RF-03, RNF-01, RNF-02, RNF-04.

**Criterios de aceptación:**
* El recepcionista debe iniciar sesión desde una tablet reconocida. Los roles "recepcionista" y "administrador" tienen acceso al módulo.
* Escanea el QR de la reserva para iniciar la atención. Habilitado desde 15 minutos antes hasta 10 minutos después de la hora reservada (ambos límites inclusive); fuera de ventana: HTTP 422 y mensaje "QR fuera del horario de atención". El QR es de un solo uso.
* Para escanear el QR se requiere conexión a internet; sin conexión se muestra "No se encuentra conectado a una red". Un QR usado, cancelado, reemplazado por una modificación o inválido muestra "QR no disponible" (HTTP 422). Si el QR no se puede leer, el recepcionista puede buscar la reserva manualmente por documento del cliente.
* Si el ingreso no se guarda, el QR vuelve a estar disponible hasta el fin de la ventana. La búsqueda manual aplica la misma ventana y queda registrada con el usuario. Si dos tablets escanean el mismo QR a la vez, solo una crea la atención.
* Placa obligatoria: 6 caracteres alfanuméricos más un guion, formato `XXX-XXX` (se convierte a mayúsculas). Sin placa: "Para continuar, debe ingresar placa del automóvil". Con formato inválido: "Placa con formato inválido".
* Una vez registrada la placa, se pueden guardar de 0 a 3 fotografías JPEG/PNG de hasta 10 MB cada una (10.485.760 bytes, inclusive; mayores: HTTP 413). Si no se sube foto, el sistema marca "Sin daños visibles". La nota admite máximo 100 caracteres.
* No está permitido editar, eliminar ni agregar fotografías ni notas una vez guardadas.
* Al guardar, la atención queda en "En espera". Si se pierde la conexión después de escanear el QR, la placa, fotografías y notas se guardan en cola local persistente y se envían al restablecerse la conexión; el doble toque en "Guardar" crea una sola atención.

---

### 4.4. Módulo de Caja y Pagos

#### HU-06: Cobro en efectivo con cálculo automático de tarifas
* **Como** cajero,
* **Quiero** que el sistema calcule el total según el tipo de vehículo y el tipo de lavado,
* **Para** cobrar el monto exacto sin errores manuales.

**Trazabilidad:** RF-04, RNF-01, RNF-04.

**Criterios de aceptación:**
* El cajero debe iniciar sesión desde una tablet reconocida. Los roles "cajero" y "administrador" tienen acceso al módulo.
* No aplica cupón de descuento. El monto se carga en pantalla según el tipo de vehículo y el tipo de lavado (tabla de precios de la sección 2). El total lo calcula el sistema; no se acepta un monto enviado desde el dispositivo.
* Solo se puede cobrar una atención en "Listo para recoger" (otro estado: HTTP 409 `ORDER_NOT_READY`), llegue o no la notificación push al cliente.
* El estado inicial del cobro es "Pendiente". Se registra el cobro al seleccionar "Pagar", previa confirmación en un diálogo con total, efectivo recibido y vuelto, en soles con 2 decimales.
* El efectivo recibido debe ser mayor o igual al total; si no, el pago se rechaza (HTTP 422) y sigue "Pendiente".
* El estado final es "Pagado": se emite 1 boleta de pago con el documento del cliente (DNI o Carnet de Extranjería) y se cierra la atención ("Cerrado"). No hay anulación. Solo puede existir 1 pago por atención; un segundo intento (doble toque o desde otra caja) devuelve HTTP 409 `ORDER_ALREADY_PAID` / la respuesta original si repite el `idempotency_key`.
* La boleta incluye: número correlativo, fecha y hora, documento del cliente, placa, tipo de vehículo, paquete, total, recibido y vuelto. Si la impresión o el servicio de boleta fallan, el pago permanece registrado y la boleta se puede reimprimir (reimprimir no es anular).
* El cobro requiere conexión a internet; sin conexión el botón "Pagar" no registra el pago y se muestra "No se encuentra conectado a una red".
* El cajero ubica la atención a cobrar por la placa del automóvil y hora de reserva.
* Sin conexión no se registra el cobro ni se entrega el auto. El cajero reintenta; al volver la conexión la atención sigue en 'Listo para recoger' y se cobra normalmente. Si la caída supera 5 minutos, el cajero avisa al administrador, que solo registra la incidencia. No se autoriza la entrega sin pago.

---

### 4.5. Módulo del Administrador (Tablet)

#### HU-07: Reporte de ingresos diarios y comisiones
* **Como** administrador,
* **Quiero** generar un reporte de ventas por rango de fechas desglosado por lavador,
* **Para** cuadrar la caja diaria y calcular las comisiones de los lavadores.

**Trazabilidad:** RF-05, RNF-01, RNF-04.

**Criterios de aceptación:**
* Solo el rol "administrador" puede visualizar la opción "Reporte" (otro rol: HTTP 403 sin datos).
* Considera solo pagos en estado "Pagado" e incluye lavadores activos e inactivos.
* Rango de fechas: la fecha de inicio no debe ser mayor a la fecha fin; el rango máximo es de 31 días inclusive y no admite fechas futuras (incumplimiento: HTTP 422). Los días se agrupan en hora de Perú.
* Muestra total en efectivo, por paquete, por lavador (con cantidad de atenciones, RF-05), por día y hora de corte. Si el rango no tiene ventas se muestra "Sin ventas en el rango seleccionado" con totales en 0.00.
* La comisión es sobre el precio pagado (10% sedán, 12% SUV, 15% camioneta) y se redondea a 2 decimales.
* La hora de corte es la fecha y hora en que se genera el reporte; los totales se calculan con los pagos hasta esa hora de corte, de modo que sean consistentes entre sí.
* Si una reserva se reasigna, la comisión es del lavador que queda asignado y realiza el servicio; el pago conserva el lavador asignado para reproducir el reporte.
* El tiempo de generación es menor o igual a 5 segundos (p99), medido con un rango de 31 días inclusive y 650 pagos. El botón "Generar" queda deshabilitado durante la consulta; si no hay respuesta en 15 s se muestra "Reintente" y no cambia ningún dato.

#### HU-08: Alta y bajas de usuarios/roles
* **Como** administrador,
* **Quiero** dar de alta o de baja a los usuarios del sistema,
* **Para** tener un control de los trabajadores de la empresa.

**Trazabilidad:** RF-00, RNF-01, RNF-04.
> *Refinamiento:* historia candidata a dividirse en (a) acceso y claves, (b) alta y reactivación, (c) baja y reasignación y (d) operaciones del administrador; los bloques A, B, C y D siguientes ya están separados para esa división. Fuera de alcance: edición de datos o cambio de rol de un usuario existente.

**Criterios de aceptación:**

*A. Acceso y claves*
* El Administrador, Cajero, Lavador y Recepcionista inician sesión con tipo y número de documento y contraseña, desde una tablet reconocida.
* El usuario es el número de documento y la contraseña inicial es una clave temporal aleatoria de 8 caracteres alfanuméricos (letras y números). El trabajador debe cambiarla en su primer ingreso por una de 6 a 8 caracteres con letras, al menos 1 número y al menos 1 carácter especial; se muestra "Contraseña actualizada". Mientras no la cambie, solo puede acceder al cambio de clave (HTTP 403 `PASSWORD_CHANGE_REQUIRED`). La clave temporal vence a las 48 horas.
* Si el trabajador olvida la clave, el administrador la restablece con una clave temporal. El trabajador debe cambiarla al ingresar, tanto si es por restablecimiento como por reactivación; la clave anterior deja de funcionar.
* No está permitido recuperar contraseña: si un trabajador solicita "Recuperar contraseña" ve "Si el correo está registrado, recibirás un enlace" y no se le envía ningún enlace.
* Los accesos se envían por correo. Si el correo falla, la invitación queda "PENDIENTE_ENVIO" y el administrador puede reenviarla.
* El trabajador tiene el mismo límite de 3 intentos fallidos. El administrador desbloquea la cuenta restableciendo la clave. Aplica el mismo mensaje de bloqueo.

*B. Alta y reactivación*
* Solo el rol "administrador" puede visualizar la opción "Usuarios".
* Para dar de alta se registra tipo de documento (DNI o CE), número de documento (8 dígitos DNI; 9 a 12 caracteres CE), nombre(s), apellidos, correo válido y rol, y se presiona "Registrar". El doble toque con el mismo `idempotency_key` crea un solo usuario.
* El rol es obligatorio y único: "Administrador", "Lavador", "Recepcionista" o "Cajero". El estado inicial es "Activo".
* No se permite registrar más de una vez el mismo documento: se muestra "Usuario se encuentra registrado" (HTTP 409).
* Solo existen dos estados: "Activo" (sigue trabajando) e "Inactivo" (ya no trabaja); el cambio es en ambos sentidos. Al reactivar se emite una clave temporal y la anterior deja de funcionar.

*C. Baja y reasignación*
* Debe haber como mínimo 2 administradores activos: dar de baja a un administrador cuando solo hay 2 se rechaza con HTTP 409 y el mensaje "Debe haber al menos 2 administradores activos"; la validación es atómica ante bajas simultáneas.
* No se puede dar de baja a un lavador con autos pendientes: ingresados en "En espera" o en lavado ("En lavado" y "En secado"). "Listo para recoger" no cuenta como pendiente. Al intentarlo se muestra "Lavador con asignación en curso y/o pendiente" (HTTP 409).
* Dar de baja es cambiar el estado a "Inactivo". Las reservas futuras sin ingreso no bloquean la baja: se reasignan a otro lavador disponible en la franja y conservan su QR vigente; si no hay lavador disponible, se cancela la reserva y se invalida su QR. Baja y reasignación forman una sola transacción.
* En ambos casos se notifica al cliente por push y SMS: "Tu reserva fue reasignada a otro lavador." / "Tu reserva fue cancelada por falta de lavador disponible."
* Una atención en "Listo para recoger" sigue asignada al lavador dado de baja.
* La baja revoca las sesiones al instante (siguiente petición: HTTP 401 `SESSION_REVOKED`).

*D. Operaciones del administrador*
* El administrador puede llevar la atención a cualquier estado anterior al actual, con registro de quién, cuándo y motivo. No se puede corregir una atención 'Cerrado'. Al corregir, se notifica al cliente por push y se reinicia el aviso: al volver a 'Listo para recoger' se notifica de nuevo. El mensaje que visualiza el cliente es "Tu atención fue actualizada a '<estado>'."
* Registro y revocación de tablets por el administrador. La carga inicial crea los 2 primeros administradores y la primera tablet. Al revocar una tablet se cierran sus sesiones al instante.