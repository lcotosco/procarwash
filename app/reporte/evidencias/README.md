# Evidencias por caso de prueba

Generadas con `npm run evidencias` sobre datos ficticios, base en memoria, reloj controlado y proveedores simulados.

| Caso | Título | Resultado | Capturas |
|---|---|---|--:|
| [TC-001](TC-001/resultado.md) | Registrar un cliente nuevo con DNI | Aprobado | 2 |
| [TC-002](TC-002/resultado.md) | Aceptar CE en sus longitudes límite | Aprobado | 0 |
| [TC-003](TC-003/resultado.md) | Rechazar documentos fuera de longitud | Aprobado | 0 |
| [TC-004](TC-004/resultado.md) | Aceptar contraseña de 6 y de 8 caracteres | Aprobado | 0 |
| [TC-005](TC-005/resultado.md) | Rechazar contraseña de 5 y de 9 caracteres | Aprobado | 0 |
| [TC-006](TC-006/resultado.md) | Rechazar contraseña sin letra, número o carácter especial | Aprobado | 0 |
| [TC-007](TC-007/resultado.md) | Rechazar celular o correo con formato inválido | Aprobado | 0 |
| [TC-008](TC-008/resultado.md) | Rechazar documento ya registrado | Aprobado | 0 |
| [TC-009](TC-009/resultado.md) | Rechazar correo ya registrado en otro documento | Aprobado | 0 |
| [TC-010](TC-010/resultado.md) | Crear una sola cuenta ante doble toque | Aprobado | 1 |
| [TC-011](TC-011/resultado.md) | Iniciar sesión con credenciales correctas | Aprobado | 0 |
| [TC-012](TC-012/resultado.md) | Rechazar contraseña incorrecta | Aprobado | 0 |
| [TC-013](TC-013/resultado.md) | Responder igual con correo registrado y no registrado | Aprobado | 0 |
| [TC-014](TC-014/resultado.md) | Validar vigencia del enlace de recuperación | Aprobado | 0 |
| [TC-015](TC-015/resultado.md) | Rechazar enlace ya utilizado | Aprobado | 0 |
| [TC-016](TC-016/resultado.md) | Crear reserva y obtener QR | Aprobado | 0 |
| [TC-017](TC-017/resultado.md) | Rechazar tipo de vehículo no permitido | Aprobado | 0 |
| [TC-018](TC-018/resultado.md) | Ofrecer solo franjas dentro del horario | Aprobado | 0 |
| [TC-019](TC-019/resultado.md) | Aceptar la tercera reserva de una franja | Aprobado | 0 |
| [TC-020](TC-020/resultado.md) | Rechazar la cuarta reserva de una franja | Aprobado | 2 |
| [TC-021](TC-021/resultado.md) | Rechazar la tercera reserva diaria del cliente | Aprobado | 0 |
| [TC-022](TC-022/resultado.md) | Permitir dos reservas en la misma hora | Aprobado | 0 |
| [TC-023](TC-023/resultado.md) | Vender una sola vez el último cupo | Aprobado | 0 |
| [TC-024](TC-024/resultado.md) | Impedir elegir un lavador ocupado | Aprobado | 1 |
| [TC-025](TC-025/resultado.md) | Exigir la selección de lavador | Aprobado | 0 |
| [TC-026](TC-026/resultado.md) | Asignar un lavador una sola vez ante concurrencia | Aprobado | 0 |
| [TC-027](TC-027/resultado.md) | Modificar justo 2 horas antes | Aprobado | 0 |
| [TC-028](TC-028/resultado.md) | Rechazar modificación y cancelación tardías | Aprobado | 0 |
| [TC-029](TC-029/resultado.md) | Invalidar el QR anterior al modificar | Aprobado | 0 |
| [TC-030](TC-030/resultado.md) | Invalidar el QR al cancelar | Aprobado | 0 |
| [TC-031](TC-031/resultado.md) | Marcar inasistencia después de 10 minutos | Aprobado | 0 |
| [TC-032](TC-032/resultado.md) | Impedir el escaneo sin conexión | Aprobado | 3 |
| [TC-033](TC-033/resultado.md) | Impedir consultar reservas de otro cliente | Aprobado | 0 |
| [TC-034](TC-034/resultado.md) | Exigir sesión para reservar | Aprobado | 0 |
| [TC-035](TC-035/resultado.md) | Reflejar cada estado en la app del cliente | Aprobado | 6 |
| [TC-036](TC-036/resultado.md) | Entregar push dentro del SLA | Aprobado | 0 |
| [TC-037](TC-037/resultado.md) | Enviar SMS si el push no está permitido | Aprobado | 0 |
| [TC-038](TC-038/resultado.md) | Enviar SMS si falla el proveedor de push | Aprobado | 0 |
| [TC-039](TC-039/resultado.md) | No duplicar el aviso ante reprocesos | Aprobado | 0 |
| [TC-040](TC-040/resultado.md) | Impedir ver la atención de otro cliente | Aprobado | 0 |
| [TC-041](TC-041/resultado.md) | Mostrar solo las atenciones asignadas | Aprobado | 2 |
| [TC-042](TC-042/resultado.md) | Bloquear el ingreso desde un dispositivo no reconocido | Aprobado | 0 |
| [TC-043](TC-043/resultado.md) | Avanzar en la secuencia completa | Aprobado | 0 |
| [TC-044](TC-044/resultado.md) | Rechazar saltos, retrocesos y cierre manual | Aprobado | 0 |
| [TC-045](TC-045/resultado.md) | Impedir modificar atención ajena | Aprobado | 0 |
| [TC-046](TC-046/resultado.md) | No persistir un estado sin Guardar | Aprobado | 2 |
| [TC-047](TC-047/resultado.md) | Aplicar una vez el doble toque en Guardar | Aprobado | 2 |
| [TC-048](TC-048/resultado.md) | Sincronizar estados guardados sin conexión | Aprobado | 6 |
| [TC-049](TC-049/resultado.md) | Denegar recepción a cajero y lavador | Aprobado | 2 |
| [TC-050](TC-050/resultado.md) | Registrar el ingreso con evidencia | Aprobado | 0 |
| [TC-051](TC-051/resultado.md) | Aceptar escaneo en los bordes de la ventana | Aprobado | 0 |
| [TC-052](TC-052/resultado.md) | Rechazar escaneo fuera de la ventana | Aprobado | 0 |
| [TC-053](TC-053/resultado.md) | Rechazar QR reutilizado | Aprobado | 0 |
| [TC-054](TC-054/resultado.md) | Crear una sola atención ante guardado simultáneo en dos tablets | Aprobado | 0 |
| [TC-055](TC-055/resultado.md) | Exigir la placa | Aprobado | 2 |
| [TC-056](TC-056/resultado.md) | Validar longitud y formato de la placa | Aprobado | 0 |
| [TC-057](TC-057/resultado.md) | Aceptar ingreso sin fotos ni nota | Aprobado | 0 |
| [TC-058](TC-058/resultado.md) | Aceptar los máximos de fotos y nota | Aprobado | 0 |
| [TC-059](TC-059/resultado.md) | Rechazar cantidad o nota excedida | Aprobado | 0 |
| [TC-060](TC-060/resultado.md) | Rechazar formato o peso no permitido | Aprobado | 0 |
| [TC-061](TC-061/resultado.md) | Impedir alterar fotografías guardadas | Aprobado | 0 |
| [TC-062](TC-062/resultado.md) | Sincronizar el ingreso guardado sin conexión | Aprobado | 3 |
| [TC-063](TC-063/resultado.md) | Calcular las 6 tarifas | Aprobado | 2 |
| [TC-064](TC-064/resultado.md) | Ignorar un monto alterado por el cliente | Aprobado | 0 |
| [TC-065](TC-065/resultado.md) | Denegar caja a roles no autorizados | Aprobado | 0 |
| [TC-066](TC-066/resultado.md) | Cobrar con monto exacto | Aprobado | 0 |
| [TC-067](TC-067/resultado.md) | Calcular el vuelto | Aprobado | 0 |
| [TC-068](TC-068/resultado.md) | Rechazar efectivo insuficiente | Aprobado | 0 |
| [TC-069](TC-069/resultado.md) | Registrar pago, emitir boleta y cerrar | Aprobado | 3 |
| [TC-070](TC-070/resultado.md) | Rechazar cobro antes de terminar el lavado | Aprobado | 0 |
| [TC-071](TC-071/resultado.md) | Registrar un solo pago ante concurrencia | Aprobado | 0 |
| [TC-072](TC-072/resultado.md) | Impedir anular o editar un pago | Aprobado | 0 |
| [TC-073](TC-073/resultado.md) | Denegar el reporte a otros roles | Aprobado | 3 |
| [TC-074](TC-074/resultado.md) | Consultar un solo día | Aprobado | 0 |
| [TC-075](TC-075/resultado.md) | Rechazar inicio mayor que fin | Aprobado | 0 |
| [TC-076](TC-076/resultado.md) | Mostrar un rango sin ventas | Aprobado | 0 |
| [TC-077](TC-077/resultado.md) | Calcular las comisiones por tipo de vehículo | Aprobado | 0 |
| [TC-078](TC-078/resultado.md) | Excluir atenciones no pagadas | Aprobado | 0 |
| [TC-079](TC-079/resultado.md) | Cuadrar los totales por todas las vistas | Aprobado | 0 |
| [TC-080](TC-080/resultado.md) | Generar el reporte dentro del SLA | Aprobado | 0 |
| [TC-081](TC-081/resultado.md) | Registrar un lavador | Aprobado | 2 |
| [TC-082](TC-082/resultado.md) | Rechazar alta con cero o dos roles | Aprobado | 0 |
| [TC-083](TC-083/resultado.md) | Rechazar documento o correo inválidos | Aprobado | 0 |
| [TC-084](TC-084/resultado.md) | Rechazar trabajador duplicado | Aprobado | 0 |
| [TC-085](TC-085/resultado.md) | Denegar la gestión de usuarios a otros roles | Aprobado | 3 |
| [TC-086](TC-086/resultado.md) | Cambiar la clave temporal en el primer ingreso | Aprobado | 1 |
| [TC-087](TC-087/resultado.md) | Bloquear funciones sin cambiar la clave temporal | Aprobado | 0 |
| [TC-088](TC-088/resultado.md) | Rechazar clave nueva fuera de la política | Aprobado | 0 |
| [TC-089](TC-089/resultado.md) | Restablecer clave por el administrador | Aprobado | 0 |
| [TC-090](TC-090/resultado.md) | Impedir autorrecuperación a trabajadores | Aprobado | 0 |
| [TC-091](TC-091/resultado.md) | Permitir baja con 3 administradores | Aprobado | 0 |
| [TC-092](TC-092/resultado.md) | Impedir quedar con menos de 2 administradores | Aprobado | 0 |
| [TC-093](TC-093/resultado.md) | Mantener 2 administradores ante bajas simultáneas | Aprobado | 0 |
| [TC-094](TC-094/resultado.md) | Revocar la sesión al dar de baja | Aprobado | 0 |
| [TC-095](TC-095/resultado.md) | Reactivar un usuario inactivo | Aprobado | 0 |
| [TC-096](TC-096/resultado.md) | Reasignar la reserva a un lavador libre | Aprobado | 0 |
| [TC-097](TC-097/resultado.md) | Cancelar la reserva sin lavador libre | Aprobado | 0 |
| [TC-098](TC-098/resultado.md) | Respetar el límite diario ante reservas simultáneas | Aprobado | 0 |
| [TC-099](TC-099/resultado.md) | Crear una sola reserva ante doble toque o reintento | Aprobado | 0 |
| [TC-100](TC-100/resultado.md) | Completar el flujo de la reserva al reporte | Aprobado | 13 |
| [TC-101](TC-101/resultado.md) | Asignar la comisión al lavador tras una reasignación | Aprobado | 0 |
| [TC-102](TC-102/resultado.md) | No exponer contraseñas en texto plano | Aprobado | 0 |
| [TC-103](TC-103/resultado.md) | Cancelar justo 2 horas antes | Aprobado | 0 |
| [TC-104](TC-104/resultado.md) | No enviar SMS si el push se entrega | Aprobado | 0 |
| [TC-105](TC-105/resultado.md) | Enviar SMS si el push no responde | Aprobado | 0 |
| [TC-106](TC-106/resultado.md) | Crear una sola atención ante doble Guardar sin conexión | Aprobado | 2 |
| [TC-107](TC-107/resultado.md) | Permitir el reescaneo tras un ingreso no guardado | Aprobado | 1 |
| [TC-108](TC-108/resultado.md) | Bloquear la baja solo con autos pendientes | Aprobado | 0 |
| [TC-109](TC-109/resultado.md) | Permitir recepción y caja al administrador | Aprobado | 0 |
| [TC-110](TC-110/resultado.md) | Consultar las reservas propias | Aprobado | 1 |
| [TC-111](TC-111/resultado.md) | Calcular el vuelto en el borde superior | Aprobado | 0 |
| [TC-112](TC-112/resultado.md) | Aceptar clave de trabajador de 6 y de 8 caracteres | Aprobado | 0 |
| [TC-113](TC-113/resultado.md) | Aceptar el enlace a los 15 minutos exactos | Aprobado | 0 |
| [TC-114](TC-114/resultado.md) | Impedir modificar o cancelar la reserva de otro cliente | Aprobado | 0 |
| [TC-115](TC-115/resultado.md) | Rechazar modificación a franja llena o lavador ocupado | Aprobado | 0 |
| [TC-116](TC-116/resultado.md) | Rechazar mover una reserva a una fecha con el límite diario | Aprobado | 0 |
| [TC-117](TC-117/resultado.md) | Crear una sola cuenta ante registros simultáneos | Aprobado | 0 |
| [TC-118](TC-118/resultado.md) | No ofrecer un lavador inactivo | Aprobado | 2 |
| [TC-119](TC-119/resultado.md) | Rechazar contraseña fuera de política al recuperar | Aprobado | 0 |
| [TC-120](TC-120/resultado.md) | No duplicar el aviso si el push responde tarde | Aprobado | 0 |
| [TC-121](TC-121/resultado.md) | Reasignar y cancelar varias reservas en una sola baja | Aprobado | 0 |
| [TC-122](TC-122/resultado.md) | Conservar el QR de una reserva reasignada | Aprobado | 0 |
| [TC-123](TC-123/resultado.md) | Bloquear la cuenta tras 3 intentos fallidos | Aprobado | 0 |
| [TC-124](TC-124/resultado.md) | Reiniciar el contador de intentos con un inicio exitoso | Aprobado | 0 |
| [TC-125](TC-125/resultado.md) | Limitar a 3 solicitudes de recuperación cada 24 horas | Aprobado | 0 |
| [TC-126](TC-126/resultado.md) | Anular los enlaces anteriores al pedir uno nuevo | Aprobado | 0 |
| [TC-127](TC-127/resultado.md) | Validar longitud máxima de nombre, apellidos y correo | Aprobado | 0 |
| [TC-128](TC-128/resultado.md) | Exigir 3 horas de anticipación para reservar | Aprobado | 0 |
| [TC-129](TC-129/resultado.md) | Ofrecer otra franja si no hay lavador libre | Aprobado | 0 |
| [TC-130](TC-130/resultado.md) | Mostrar "No asistió" al cliente | Aprobado | 0 |
| [TC-131](TC-131/resultado.md) | Mostrar la última hora de actualización sin conexión | Aprobado | 5 |
| [TC-132](TC-132/resultado.md) | Reintentar el SMS hasta 2 veces si el proveedor falla | Aprobado | 0 |
| [TC-133](TC-133/resultado.md) | Descartar un cambio offline que genera conflicto | Aprobado | 0 |
| [TC-134](TC-134/resultado.md) | Rechazar placa con formato inválido y pasar a mayúsculas | Aprobado | 0 |
| [TC-136](TC-136/resultado.md) | Impedir alterar las notas guardadas | Aprobado | 0 |
| [TC-137](TC-137/resultado.md) | Reimprimir la boleta sin anular el pago | Aprobado | 0 |
| [TC-138](TC-138/resultado.md) | Rechazar el cobro sin conexión y cobrar al volver la red | Aprobado | 3 |
| [TC-139](TC-139/resultado.md) | Validar el rango máximo de 31 días | Aprobado | 0 |
| [TC-140](TC-140/resultado.md) | Redondear la comisión a 2 decimales (mitad hacia arriba) | Aprobado | 0 |
| [TC-141](TC-141/resultado.md) | Vencer la clave temporal a las 48 horas | Aprobado | 0 |
| [TC-142](TC-142/resultado.md) | Reenviar los accesos si falla el correo | Aprobado | 0 |
| [TC-143](TC-143/resultado.md) | Revocar una tablet reconocida | Aprobado | 0 |
| [TC-144](TC-144/resultado.md) | Levantar el bloqueo pasada 1 hora | Aprobado | 0 |
| [TC-145](TC-145/resultado.md) | Levantar el bloqueo al cambiar la contraseña con el enlace | Aprobado | 0 |
| [TC-146](TC-146/resultado.md) | Enviar un correo de aviso al bloquearse la cuenta | Aprobado | 0 |
| [TC-147](TC-147/resultado.md) | Mantener el bloqueo aunque la clave sea correcta | Aprobado | 0 |
| [TC-148](TC-148/resultado.md) | Cerrar las sesiones abiertas al cambiar la contraseña | Aprobado | 0 |
| [TC-149](TC-149/resultado.md) | Reintentar el correo de recuperación si el servicio falla | Aprobado | 0 |
| [TC-150](TC-150/resultado.md) | Mostrar el error y no duplicar la cuenta si el servicio no responde | Aprobado | 3 |
| [TC-151](TC-151/resultado.md) | Rechazar como cliente el documento de un trabajador activo o inactivo | Aprobado | 0 |
| [TC-152](TC-152/resultado.md) | Mostrar junto al campo los requisitos de la contraseña y los cumplidos | Aprobado | 1 |
| [TC-153](TC-153/resultado.md) | Cumplir p95 menor o igual a 2 s en registro e inicio de sesión | Aprobado | 0 |
| [TC-155](TC-155/resultado.md) | Limitar la franja a los lavadores activos libres | Aprobado | 0 |
| [TC-157](TC-157/resultado.md) | Rechazar un QR alterado | Aprobado | 0 |
| [TC-158](TC-158/resultado.md) | Identificar cada QR con su reserva | Aprobado | 0 |
| [TC-159](TC-159/resultado.md) | Conservar la reserva original y su QR si se rechaza la modificación | Aprobado | 0 |
| [TC-160](TC-160/resultado.md) | Excluir las reservas canceladas del máximo diario | Aprobado | 0 |
| [TC-161](TC-161/resultado.md) | Revertir "No asistió" y permitir escanear 10 minutos | Aprobado | 0 |
| [TC-162](TC-162/resultado.md) | Impedir revertir una atención "Cerrado" | Aprobado | 0 |
| [TC-163](TC-163/resultado.md) | Denegar la reversión de "No asistió" a otros roles | Aprobado | 0 |
| [TC-164](TC-164/resultado.md) | Cumplir p95 menor o igual a 3 s al crear y modificar reservas | Aprobado | 0 |
| [TC-165](TC-165/resultado.md) | Mostrar cada cambio de estado en la app en 5 s o menos | Aprobado | 0 |
| [TC-166](TC-166/resultado.md) | Resincronizar el estado al reconectar la app | Aprobado | 5 |
| [TC-167](TC-167/resultado.md) | Dejar el aviso en AVISO_NO_ENTREGADO si fallan los 3 envíos de SMS | Aprobado | 0 |
| [TC-168](TC-168/resultado.md) | Marcar en caja "⚠ Cliente sin notificar" | Aprobado | 1 |
| [TC-169](TC-169/resultado.md) | Quitar la marca al cobrar | Aprobado | 0 |
| [TC-170](TC-170/resultado.md) | Quitar la marca cuando el cajero confirma que avisó al cliente | Aprobado | 1 |
| [TC-171](TC-171/resultado.md) | Medir el SLA del push solo con la tablet sincronizada | Aprobado | 0 |
| [TC-172](TC-172/resultado.md) | Rechazar el cambio de una atención "Cerrado" o "No asistió" | Aprobado | 0 |
| [TC-173](TC-173/resultado.md) | Mostrar la atención al lavador cuando recepción confirma el ingreso | Aprobado | 1 |
| [TC-174](TC-174/resultado.md) | Buscar la reserva por el documento del cliente | Aprobado | 0 |
| [TC-175](TC-175/resultado.md) | Aplicar la ventana del QR a la búsqueda manual | Aprobado | 0 |
| [TC-176](TC-176/resultado.md) | Rechazar el reescaneo fuera de la ventana tras un ingreso no guardado | Aprobado | 0 |
| [TC-177](TC-177/resultado.md) | Rechazar un ingreso sin reserva de la aplicación | Aprobado | 0 |
| [TC-178](TC-178/resultado.md) | Ubicar la atención a cobrar por placa y hora de reserva | Aprobado | 0 |
| [TC-179](TC-179/resultado.md) | Emitir la boleta con todos sus datos | Aprobado | 0 |
| [TC-180](TC-180/resultado.md) | Numerar las boletas de forma correlativa sin repetir | Aprobado | 0 |
| [TC-181](TC-181/resultado.md) | Cancelar el diálogo de pago sin registrar el cobro | Aprobado | 1 |
| [TC-182](TC-182/resultado.md) | Registrar la incidencia por caída superior a 5 minutos sin autorizar la entrega | Aprobado | 0 |
| [TC-184](TC-184/resultado.md) | Mantener el pago si falla la emisión de la boleta | Aprobado | 0 |
| [TC-185](TC-185/resultado.md) | Agrupar los pagos por día en hora de Perú | Aprobado | 0 |
| [TC-186](TC-186/resultado.md) | Mostrar la cantidad de atenciones pagadas por lavador | Aprobado | 0 |
| [TC-187](TC-187/resultado.md) | Respetar la hora de corte del reporte | Aprobado | 0 |
| [TC-188](TC-188/resultado.md) | Deshabilitar "Generar" y mostrar "Reintente" si no hay respuesta en 15 s | Aprobado | 2 |
| [TC-189](TC-189/resultado.md) | Bloquear al trabajador tras 3 intentos fallidos | Aprobado | 0 |
| [TC-190](TC-190/resultado.md) | Desbloquear al trabajador restableciendo su clave | Aprobado | 0 |
| [TC-191](TC-191/resultado.md) | Rechazar como trabajador el documento de un cliente | Aprobado | 0 |
| [TC-192](TC-192/resultado.md) | Revertir la baja completa si falla la reasignación | Aprobado | 0 |
| [TC-193](TC-193/resultado.md) | Corregir la atención a un estado anterior con registro y aviso | Aprobado | 0 |
| [TC-194](TC-194/resultado.md) | Notificar de nuevo al volver a "Listo para recoger" tras una corrección | Aprobado | 0 |
| [TC-195](TC-195/resultado.md) | Rechazar la corrección de una atención "Cerrado" o hacia un estado posterior | Aprobado | 0 |
| [TC-196](TC-196/resultado.md) | Denegar la corrección a otros roles y exigir motivo | Aprobado | 0 |
| [TC-197](TC-197/resultado.md) | Registrar una tablet reconocida | Aprobado | 0 |
| [TC-198](TC-198/resultado.md) | Denegar el registro de tablets a otros roles | Aprobado | 0 |
| [TC-199](TC-199/resultado.md) | Crear los 2 primeros administradores y la primera tablet en la carga inicial | Aprobado | 0 |
| [TC-200](TC-200/resultado.md) | Crear un solo usuario ante doble toque en "Registrar" | Aprobado | 1 |
| [TC-201](TC-201/resultado.md) | Generar la clave temporal de 8 caracteres alfanuméricos | Aprobado | 0 |
| [TC-202](TC-202/resultado.md) | Mantener el bloqueo del trabajador pasada 1 hora | Aprobado | 0 |
| [TC-203](TC-203/resultado.md) | Rechazar fechas futuras en el reporte | Aprobado | 0 |
| [TC-204](TC-204/resultado.md) | Permitir el inicio de sesión de un cliente desde un dispositivo no reconocido | Aprobado | 0 |
| [TC-205](TC-205/resultado.md) | Bloquear el ingreso de recepcionista, cajero y administrador desde una tablet no reconocida | Aprobado | 0 |
| [TC-206](TC-206/resultado.md) | Elegir la reserva correcta cuando el cliente tiene dos a la misma hora | Aprobado | 0 |
| [TC-207](TC-207/resultado.md) | Devolver la respuesta original si el registro se procesó y la respuesta se perdió | Aprobado | 0 |
| [TC-208](TC-208/resultado.md) | Emitir la boleta con documento Carnet de Extranjería | Aprobado | 0 |
| [TC-209](TC-209/resultado.md) | Rechazar la reversión de "No asistió" hecha por un rol distinto del administrador | Aprobado | 0 |
