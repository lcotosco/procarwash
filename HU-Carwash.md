# Sistema de Gestión Integral para Lavado de Carros (Car Wash)

## 1. Resumen
Solución diseñada para digitalizar, optimizar y controlar la operación diaria del negocio, mejorando la experiencia del cliente y maximizando la rentabilidad operativa.

Centralizar la administración de reservas, el control operativo en pista (entrada y salidad de autos), la facturación y el análisis financiero en una única plataforma, eliminando los cuellos de botella, las pérdidas por errores manuales y la incertidumbre en los tiempos de atención.

La implementación de esta plataforma transforma un servicio tradicional en una operación escalable y basada en datos. Proporciona a la gerencia visibilidad inmediata sobre los ingresos diarios, los servicios más rentables y la capacidad instalada, facilitando la toma de decisiones estratégicas para el crecimiento del negocio.

## 2. Reglas de negocio
* Los tipos de vehiculos permitidos son sedán, suv y camionetas de todas las marcas. 
* La comisión del lavador es del 10% para vehiculo sedán, 12% para suv y 15% para camioneta. Se paga al lavador asginado de la reserva.
* El precio disponible de cada lavado básico: sedán (S/ 15.00), suv (S/ 20.00), camioneta (S/ 25.00).
* El precio disponible de cada lavado completo: sedán (S/ 30.00), suv (S/ 40.00), camioneta (S/ 50.00).
* La atención solo es con reserva generado por la aplicación móvil
* El método de pago solo es en efectivo. No se puede anular un pago.
* No aplica cambios de tarifa.
* Solo se podrán registrar clientes que cuenten con tipo de documento DNI (8 dígitos) y Carnet de Extranjería (9-12 caracteres).
* La unicidad es por tipo y número de documento registrado.
* Los trabajadores deben ingresar al aplicativo desde las tablets del carwash. No se podrá acceder desde otro dispositivo no reconocido. Se excluye los cliente.
* Un trabajador solo puede tener un solo rol.
* Recuperar contraseña solo aplica a los cliente.
* Por atención pagada solo se emite boleta o comprobante. No se entrega el auto sin realizar el pago. No hay anulación de pago por servicio contratado.
* La atención inicia cuando un cliente tiene agendado una reserva, al acercarse al carwash el recepcionista escanea el QR brindado por el cliente para dar veracidad y procede con el llenado de los datos del vehiculo y toma de fotografía. Una vez finalizado, el lavador toma el vehiculo e inicia con el proceso de lavado. Una vez finalizado el cliente recibe una notificación al móvil y podrá acercarse a la caja para realizar el pago por el servicio correspondiente. Una vez  el pago se procede con finalizar la atención de la reserva.

---

## 3. Requerimientos del sistema

### 3.1. Requerimientos funcionales
* **RF-01:** El sistema debe permitir a los clientes crear, consultar, modificar y cancelar reservas desde la aplicación móvil seleccionando el tipo de vehículo, el paquete de lavado y una franja horaria disponible. Solo esta permitido 3 reservas por cada horario disponible (Ejemplo: 9am - 10am)
* **RF-02:** El sistema debe gestionar el ciclo de vida del servicio en pista y reflejar el avance en tiempo real en la aplicación del cliente
* **RF-03:** El sistema debe ofrecer un módulo de recepción (checklist de entrada) en tablet para documentar el estado físico exterior del vehículo antes de iniciar el servicio.
* **RF-04:**  El sistema debe calcular de manera automática el importe total a cobrar por cada servicio realizado, eliminando cálculos manuales en caja
* **RF-05:** El sistema debe consolidar la información de ventas diarias y productividad operativa para el cuadre de caja y el pago de incentivos al personal

### 3.2. Requerimientos no funcionales
* **RNF-01:** El sistema debe gestionar transacciones concurrentes mediante bloqueos optimistas o pesimistas en base de datos para evitar condiciones de carrera
* **RNF-02:** El módulo operativo en tablet (recepción y actualización de estados) debe seguir operando ante intermitencias o caídas temporales de conexión a internet en la zona de lavado. El escaneo del QR es la excepción: requiere conexión a internet
* **RNF-03:** El servicio de mensajería y eventos en tiempo real debe mantener una baja latencia para asegurar una comunicación oportuna con el cliente menor o igual a 5 segundos (p99).
* **RNF-04:** Cada acción se autoriza por rol en el servidor, las contraseñas se almacenan cifradas con hash y las fotografías y pagos guardados no pueden editarse ni eliminarse.

---

## 4. Historias de Usuarios

### 4.1. Módulo del Cliente (App Móvil)

#### HU-01: Registro seguro e inicio de sesión
* **Como** cliente nuevo,
* **Quiero** crear una cuenta e iniciar sesión con tipo de documento, número documento y contraseña,
* **Para** realizar reserva de lavado de auto de forma única y segura.

**Criterios de aceptación:**
* Si el cliente es nuevo, puede presionar en "Crear cuenta" y debe completar: tipo de documento, número de documento, nombre(s), apellidos, celular (9 dígitos que inicia en 9), correo válido, una contraseña (6 carácteres mínimo y 8 caracteres máximo que debe incluir siempre letras, al menos 1 número y almenos 1 caracter especial). Si la contraseña no cumple los requisitos se debe mostrar "Contraseña no cumple formato". No hay validación de doble autenticación o factor adicional. 
* DNI: 8 dígitos. CE: 9 a 12 caracteres. Unicidad por (tipo, número).
* Cuando le da en el botón "Registrar" se visualiza el mensaje de "Registro exitoso". Si se presiona mas de una vez se debe tomar siempre la primera petición, generar valor de idempotencia.
* No se puede registrar mas de una vez. Mostrar mensaje "Usuario se encuentra registrado". Tomar como valor único el tipo de documento y número de documento. No se puede utilizar el mismo correo en mas de un registro.
* Para iniciar sesión se debe ingresar el tipo de documento, número de documento y la contraseña.
* Con "Recuperar contraseña", el cliente ingresa su correo registrado y recibe un enlace de un solo uso, válido por 15 minutos, para crear una contraseña nueva. Si ya fue utilizado o paso el tiempo se mostrará mensaje "Enlace caducado y/o utilizado". Si ingresa un correo registrado o no se mostrará mensaje "Si el correo está registrado, recibirás un enlace".
* Al intentar registrar un correo ya usado en otro documento se muestra "Usuario se encuentra registrado".
* Si el inicio de sesión falla, el mensaje no indica qué dato es incorrecto.

#### HU-02: Gestión de reservas y control de capacidad
* **Como** cliente,
* **Quiero** ingresar seleccionar el tipo de vehículo, el paquete de lavado y un horario disponible,
* **Para** obtener un código QR de confirmación y asegurar mi atención.

**Criterios de aceptación:**
* Inicia sesión en la aplicación para iniciar con la reserva (usuario y contraseña).
* Se confirma la reserva cuando se genera un QR de atención.
* Se puede cancelar, actualizar y consultar la reserva.
* Un cliente solo puede registrar máximo dos reservas para el día del servicio.
* Horario seleccionables de 9:00 am a 1:00pm y 3pm a 6pm. Hora Perú El tiempo 1 hora de atención.
* Disponibilidad de 3 reservas por hora. Si no hay horario disponible se podrá seleccionar en otra fecha. Solo 3 lavadores por turno horario. Cliente puede reservar hasta máximo dos servicios en la misma hora.
* El cliente debe seleccionar obligatoriamente al lavador que se encuentre sin otra asignación en esa franja. Si no esta disponible no permite seleccionar. Un lavador no puede tener dos asignaciones en una misma franja horaria.
* Modificar reserva permitido hasta 2 horas antes. Se puede cancelar reserva hasta 2 hora antes.
* Al modificar reserva el QR generado queda invalido y se genera un nuevo.
* Al anular reserva el QR generado queda invalido y no se genera un nuevo.
* Si no se escanea el QR hasta 10 minutos después de la hora, la reserva pasa a "No asistió" y el cupo no se vuelve a ofrecer para esa hora. Para escanear el QR desde el aplicativo se requiere conexión a internet.
* Cancelar una reserva libera el cupo y no cuenta para el máximo de dos reservas diarias.
* Modificar una reserva respeta los cupos de la franja, la disponibilidad del lavador y el máximo diario. Si se rechaza, la reserva original y su QR siguen vigentes.
* Puede haber más de 3 lavadores activos, pero cada franja mantiene el máximo de 3 reservas. Un lavador "Inactivo" no se ofrece.

#### HU-03: Actualización de estados y notificación en tiempo real
* **Como** cliente,
* **Quiero** visualizar el avance del lavado en mi pantalla y recibir una alerta cuando termine,
* **Para** acudir a recoger mi vehículo en el momento exacto.

**Criterios de aceptación:**
* Si el estado es "Listo para recoger" se envía una notificación push indicando la finalización. El tiempo de notificación es menor o igual a 5 segundos (p99) siempre que el lavador tenga conexión estable con el internet. El cliente debe tener configurado para permitir notificaciones push. Si se presenta problemas con la notificación push se enviará un sms al celular. Para sms no se requiere permiso adicional del móvil.
* El cliente solo visualiza los estados "En espera", "En lavado", "En secado", "Listo para recoger", "Cerrado" y "No asistió".
* Cliente solo puede visualizar el estado de sus atenciones.
* Cada cambio de estado se ve en la app sin recargar, en 5 segundos o menos desde que se guarda.
* El SMS se envía si el push no está permitido, da error o no responde en 30 segundos (el SMS sale entre los 30 y 35 segundos).
* El cliente recibe un solo aviso: si ya se envió el SMS, el push que responde tarde no se entrega.
---

### 4.2. Módulo del Lavador (Tablet)

#### HU-04: Atención de lavados de vehiculos
* **Como** lavador,
* **Quiero** registrar el avance de mis atenciones asignadas,
* **Para** informar al cliente y que el servicio cuente para mi comisión.

**Criterios de aceptación:**
* El lavador debe iniciar sesión.
* Puede seleccionar los estados "En lavado" -> "En secado" -> "Listo para recoger". "En espera" se asignada al confirmar el ingreso y "Cerrado" al confirmar el pago. Para que se guarde el cambio de estado deberá presionar en "Guardar". Los cambios de estado son secuenciales y no permite saltarlo ni retroceder. Al guardar el cambio se visualiza "Se guardó correctamente". Cada guardado tiene un idempotencia único.
* Visualiza el tipo de vehiculo y paquete de lavado.
* Si se pierde la conexión se guarda en memoria cache y cuando se reestablezca la conexión se actualiza en automatico el estado.
* Una vez que el recepcionista confirma el ingreso del vehiculo, da por aviso verbal para el inicio del lavado.
* Cada lavador visualiza sus atenciones asignadas.
* No se puede cambiar el estado de una atención "Cerrado" o "No asistió".
---


### 4.3. Módulo Recepcionista (Tablet)

#### HU-05: Registro de ingreso y daños previos (Checklist)
* **Como** recepcionista del lavado,
* **Quiero** registrar la placa del vehículo, tomar fotos y anotar rayones o abolladuras existentes al recibirlo,
* **Para** evitar reclamos injustificados por daños que el auto ya tenía.

**Criterios de aceptación:**
* El Recepcionista debe iniciar sesión
* El rol "recepcionista" y "administrador" tendrán acceso al módulo.
* Escanea el QR de la reserva para iniciar con la atención. Habilitado desde 15 minutos antes y hasta 10 minutos despues de la hora reservada. QR solo para un solo uso
* Para escanear el QR desde el aplicativo se requiere conexión a internet. Al escanear un QR usado, cancelado o reemplazado por una modificación de la reserva se muestra el mensaje "QR no disponible". Si se escanea un QR sin conexión a internet se muestra el mensaje "No se encuentra conectado a una red".
* Validación obligatorio de la placa al registrar vehiculo (6 caracteres alfanuméricos más un guion, con formato XXX-XXX.). Si se intenta continuar sin ingresar la placa se debe mostrar mensaje "Para continuar, debe ingresar placa del automóvil".
* Una vez registrada la placa, se puede guardar 3 fotografía JPEG/PNG de hasta 10 megabytes máximo si el auto presenta algún problema externo. Si no se sube foto marcar "Sin daños visibles". La nota debe tener máximo 100 caracteres.
* No esta permitido editar, eliminar y agregar fotografías una vez guardadas.
* El QR se consume al escanearlo, aunque el ingreso no se guarde. Si el QR ya no sirve, no se realiza la atención.
* El máximo de 10 megabytes por fotografía equivale a 10.485.760 bytes.
* Si se pierde la conexión después de escanear el QR, se guarda en memoria cache y cuando se reestablezca la conexión se actualiza en automatico el estado, la placa, fotografías y notas.

---

### 4.4. Módulo de Caja y Pagos

#### HU-06: Cálculo dinámico de tarifas
* **Como** cajero,
* **Quiero** que el sistema calcule el total según el tipo y lavado del vehículo,
* **Para** cobrar el monto exacto sin errores manuales.

**Criterios de aceptación:**
* El Cajero debe iniciar sesión
* El rol "cajero" y "administrador" tendrá acceso al módulo.
* No aplica cúpon de descuento.
* El monto cargará en la pantalla según el tipo de vehiculo y tipo de lavado.
* El cliente procede con el pago una vez que recibe o no la notificación push "listo para recoger".
* El estado inicial es "Pendiente"
* Se registra el cobro al seleccionar "Pagar". Se visualiza un dialogo con el monto total, recibido y vuelto.
* El estado final es "Pagado". Se emite la boleta de pago. Se cierra la atención. No hay anulación.
* Solo se puede cobrar una atención en "Listo para recoger".
* El efectivo recibido debe cubrir el total; si no, el pago se rechaza y sigue "Pendiente".
* El total lo calcula el sistema; no se acepta un monto enviado desde el dispositivo.

---

### 4.5. Módulo del Administrador (Tablet)

#### HU-07: Reporte de ingresos diarios y comisiones
* **Como** administrador,
* **Quiero** generar un reporte de ventas por rango de fechas desglosado por operario,
* **Para** cuadrar la caja diaria y calcular las comisiones de los lavadores.

**Criterios de aceptación:**
* Solo el rol "administrador" puede visualizar la opción "reporte".
* Incluye lavadores activos e inactivos
* Comisión es sobre el precio pagado
* La fecha de inicio no debe ser mayor a la fecha fin.
* Muestra total en efectivo, por paquete, por lavador, por día y hora de corte.
* El tiempo para generar es menor a 5 segundos (P99)
* El tiempo de generación se mide con un rango de 31 días y 650 pagos.
* La hora de corte es la fecha y hora en que se genera el reporte.
* Si una reserva se reasigna, la comisión es del lavador que queda asignado y realiza el servicio.

#### HU-08: Alta y bajas de usuarios/roles
* **Como** administrador,
* **Quiero** dar de alta o de baja a los usuarios del sistema,
* **Para** tener un control de los trabajadores de la empresa.

**Criterios de aceptación:**
* El Administrador, Cajero, Lavador y Recepcionista inicia sesión con las credenciales de usuario y contraseña.
* El usuario es el número de documento y una contraseña aleatoria 8 caracteres, que incluye letras, número o alfanumericos. El trabajador cambia la contraseña en su primer ingreso (6 carácteres mínimo y 8 caracteres máximo que debe incluir siempre letras, al menos 1 número y almenos 1 caracter especial), se muestra texto "Contraseña actualizada". Si la olvida, el administrador la restablece con una clave temporal.
* Solo el rol "administrador" puede visualizar la opción "Usuarios". Debe haber como mínimo 2 administradores activos.
* Solo se tendrá dos estados que es "Activo" que sigue trabajando e "Inactivo" que ya no trabaja. El cambio de estado es en viceversa.
* Para dar de alta se debe colocar el tipo de documento (DNI o CE), número de documento (8 dígitos DNI y 9-12 caracteres CE), nombre(s), apellidos y correo valido, y presionar en el botón "Registrar". 
* Los accesos del usuario y contraseña se enviaran por correo. No debe permitir registrar mas de una vez un mismo documento de identidad, mostrar mensaje "Usuario se encuentra registrado". El estado del usuario es "Activo"
* Al crear el usuario se debe asignar el rol "Administrador", "Lavador" y "Recepcionista" y "Cajero". Solo uno
* No está permitido dar de baja a un lavador con autos pendientes: ingresados y en "En espera", o en lavado (estados "En lavado" y "En secado"). "Listo para recoger" no cuenta como pendiente. Al intentarlo, el administrador visualiza el mensaje "Lavador con asignación en curso y/o pendiente".
* Para dar de baja a un usuario se cambia a "Inactivo". Las reservas futuras sin ingreso no bloquean la baja: se reasignan a otro lavador disponible en la franja; si no hay, se cancela la reserva. En ambos casos se notifica al cliente por push y sms. Mostrar texto "Tu reserva fue reasignada a otro lavador." / "Tu reserva fue cancelada por falta de lavador disponible."
* No esta permitido recuperar contraseña.
* Al reactivar un usuario se emite una clave temporal y la anterior deja de funcionar.
* El trabajador debe cambiar la clave temporal al ingresar, tanto si es por restablecimiento como por reactivación. La clave anterior deja de funcionar.
* Si un trabajador solicita "Recuperar contraseña", ve "Si el correo está registrado, recibirás un enlace" y no se le envía ningún enlace.
* Una atención en "Listo para recoger" sigue asignada al lavador dado de baja.
* Una reserva reasignada conserva su QR vigente.
* La baja revoca sesiones al instante.