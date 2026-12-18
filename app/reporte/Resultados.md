# Resultados de ejecución: Car Wash

Generado: 17/12/2026, 2:01:02 a. m. (hora Perú) · Node v26.15.0

Entorno: local, base SQLite en memoria, reloj controlado y proveedores de correo, SMS y push **simulados**.

| Total | Aprobados | Fallidos | No ejecutados | Sin prueba |
|--:|--:|--:|--:|--:|
| 205 | 205 | 0 | 0 | 0 |

| Historia | Aprobados / Total |
|---|--:|
| HU-01 | 36 / 36 |
| HU-02 | 39 / 39 |
| HU-03 | 18 / 18 |
| HU-04 | 11 / 11 |
| HU-05 | 25 / 25 |
| HU-06 | 21 / 21 |
| HU-07 | 16 / 16 |
| HU-08 | 39 / 39 |

Tiempos medidos (no representan producción):

- hu03.test.js: p99 local con proveedor simulado: 3.7 ms
- hu07.test.js: p99 local de 1000 generaciones: 7.7 ms
- v2-cuentas.test.js: p95 registro 25 ms, inicio 17 ms (proveedores simulados)
- v2-reservas.test.js: p99 local 1.3 ms (el evento en tiempo real se emite en la misma transacción)

| ID | Trazabilidad | Título | Resultado | ms | Detalle |
|---|---|---|---|--:|---|
| TC-001 | HU-01 / AC-01 | Registrar un cliente nuevo con DNI | Aprobado | 1521 |  |
| TC-002 | HU-01 / AC-02 | Aceptar CE en sus longitudes límite | Aprobado | 151 |  |
| TC-003 | HU-01 / AC-02 | Rechazar documentos fuera de longitud | Aprobado | 209 |  |
| TC-004 | HU-01 / AC-03 | Aceptar contraseña de 6 y de 8 caracteres | Aprobado | 150 |  |
| TC-005 | HU-01 / AC-03 | Rechazar contraseña de 5 y de 9 caracteres | Aprobado | 27 |  |
| TC-006 | HU-01 / AC-03 | Rechazar contraseña sin letra, número o carácter especial | Aprobado | 39 |  |
| TC-007 | HU-01 / AC-04 | Rechazar celular o correo con formato inválido | Aprobado | 36 |  |
| TC-008 | HU-01 / AC-05 | Rechazar documento ya registrado | Aprobado | 67 |  |
| TC-009 | HU-01 / AC-05 | Rechazar correo ya registrado en otro documento | Aprobado | 57 |  |
| TC-010 | HU-01 / AC-06 | Crear una sola cuenta ante doble toque | Aprobado | 586 |  |
| TC-011 | HU-01 / AC-07 | Iniciar sesión con credenciales correctas | Aprobado | 47 |  |
| TC-012 | HU-01 / AC-07 | Rechazar contraseña incorrecta | Aprobado | 39 |  |
| TC-013 | HU-01 / AC-08 | Responder igual con correo registrado y no registrado | Aprobado | 22 |  |
| TC-014 | HU-01 / AC-09 | Validar vigencia del enlace de recuperación | Aprobado | 129 |  |
| TC-015 | HU-01 / AC-09 | Rechazar enlace ya utilizado | Aprobado | 129 |  |
| TC-016 | HU-02 / AC-01 | Crear reserva y obtener QR | Aprobado | 198 |  |
| TC-017 | HU-02 / AC-01 | Rechazar tipo de vehículo no permitido | Aprobado | 174 |  |
| TC-018 | HU-02 / AC-02 | Ofrecer solo franjas dentro del horario | Aprobado | 216 |  |
| TC-019 | HU-02 / AC-03 | Aceptar la tercera reserva de una franja | Aprobado | 205 |  |
| TC-020 | HU-02 / AC-03 | Rechazar la cuarta reserva de una franja | Aprobado | 1839 |  |
| TC-021 | HU-02 / AC-03 | Rechazar la tercera reserva diaria del cliente | Aprobado | 94 |  |
| TC-022 | HU-02 / AC-03 | Permitir dos reservas en la misma hora | Aprobado | 85 |  |
| TC-023 | HU-02 / AC-03 | Vender una sola vez el último cupo | Aprobado | 164 |  |
| TC-024 | HU-02 / AC-04 | Impedir elegir un lavador ocupado | Aprobado | 699 |  |
| TC-025 | HU-02 / AC-04 | Exigir la selección de lavador | Aprobado | 108 |  |
| TC-026 | HU-02 / AC-04 | Asignar un lavador una sola vez ante concurrencia | Aprobado | 118 |  |
| TC-027 | HU-02 / AC-05 | Modificar justo 2 horas antes | Aprobado | 92 |  |
| TC-028 | HU-02 / AC-05 | Rechazar modificación y cancelación tardías | Aprobado | 94 |  |
| TC-029 | HU-02 / AC-06 | Invalidar el QR anterior al modificar | Aprobado | 100 |  |
| TC-030 | HU-02 / AC-06 | Invalidar el QR al cancelar | Aprobado | 137 |  |
| TC-031 | HU-02 / AC-07 | Marcar inasistencia después de 10 minutos | Aprobado | 86 |  |
| TC-032 | HU-05 / AC-07 | Impedir el escaneo sin conexión | Aprobado | 2087 |  |
| TC-033 | HU-02 / AC-08 | Impedir consultar reservas de otro cliente | Aprobado | 86 |  |
| TC-034 | HU-02 / AC-01 | Exigir sesión para reservar | Aprobado | 67 |  |
| TC-035 | HU-03 / AC-01 | Reflejar cada estado en la app del cliente | Aprobado | 2413 |  |
| TC-036 | HU-03 / AC-02 | Entregar push dentro del SLA | Aprobado | 1072 |  |
| TC-037 | HU-03 / AC-03 | Enviar SMS si el push no está permitido | Aprobado | 76 |  |
| TC-038 | HU-03 / AC-03 | Enviar SMS si falla el proveedor de push | Aprobado | 88 |  |
| TC-039 | HU-03 / AC-03 | No duplicar el aviso ante reprocesos | Aprobado | 60 |  |
| TC-040 | HU-03 / AC-04 | Impedir ver la atención de otro cliente | Aprobado | 94 |  |
| TC-041 | HU-04 / AC-01 | Mostrar solo las atenciones asignadas | Aprobado | 1676 |  |
| TC-042 | HU-04 / AC-01 | Bloquear el ingreso desde un dispositivo no reconocido | Aprobado | 92 |  |
| TC-043 | HU-04 / AC-02 | Avanzar en la secuencia completa | Aprobado | 125 |  |
| TC-044 | HU-04 / AC-02 | Rechazar saltos, retrocesos y cierre manual | Aprobado | 429 |  |
| TC-045 | HU-04 / AC-02 | Impedir modificar atención ajena | Aprobado | 302 |  |
| TC-046 | HU-04 / AC-03 | No persistir un estado sin Guardar | Aprobado | 1179 |  |
| TC-047 | HU-04 / AC-03 | Aplicar una vez el doble toque en Guardar | Aprobado | 906 |  |
| TC-048 | HU-04 / AC-04 | Sincronizar estados guardados sin conexión | Aprobado | 2757 |  |
| TC-049 | HU-05 / AC-01 | Denegar recepción a cajero y lavador | Aprobado | 1389 |  |
| TC-050 | HU-05 / AC-02 | Registrar el ingreso con evidencia | Aprobado | 165 |  |
| TC-051 | HU-05 / AC-02 | Aceptar escaneo en los bordes de la ventana | Aprobado | 112 |  |
| TC-052 | HU-05 / AC-02 | Rechazar escaneo fuera de la ventana | Aprobado | 94 |  |
| TC-053 | HU-05 / AC-03 | Rechazar QR reutilizado | Aprobado | 91 |  |
| TC-054 | HU-05 / AC-03 | Crear una sola atención ante guardado simultáneo en dos tablets | Aprobado | 134 |  |
| TC-055 | HU-05 / AC-04 | Exigir la placa | Aprobado | 862 |  |
| TC-056 | HU-05 / AC-04 | Validar longitud y formato de la placa | Aprobado | 119 |  |
| TC-057 | HU-05 / AC-05 | Aceptar ingreso sin fotos ni nota | Aprobado | 107 |  |
| TC-058 | HU-05 / AC-05 | Aceptar los máximos de fotos y nota | Aprobado | 643 |  |
| TC-059 | HU-05 / AC-05 | Rechazar cantidad o nota excedida | Aprobado | 208 |  |
| TC-060 | HU-05 / AC-05 | Rechazar formato o peso no permitido | Aprobado | 340 |  |
| TC-061 | HU-05 / AC-06 | Impedir alterar fotografías guardadas | Aprobado | 143 |  |
| TC-062 | HU-05 / AC-07 | Sincronizar el ingreso guardado sin conexión | Aprobado | 4657 |  |
| TC-063 | HU-06 / AC-01 | Calcular las 6 tarifas | Aprobado | 3324 |  |
| TC-064 | HU-06 / AC-01 | Ignorar un monto alterado por el cliente | Aprobado | 231 |  |
| TC-065 | HU-06 / AC-02 | Denegar caja a roles no autorizados | Aprobado | 139 |  |
| TC-066 | HU-06 / AC-03 | Cobrar con monto exacto | Aprobado | 187 |  |
| TC-067 | HU-06 / AC-03 | Calcular el vuelto | Aprobado | 219 |  |
| TC-068 | HU-06 / AC-03 | Rechazar efectivo insuficiente | Aprobado | 133 |  |
| TC-069 | HU-06 / AC-04 | Registrar pago, emitir boleta y cerrar | Aprobado | 1087 |  |
| TC-070 | HU-06 / AC-04 | Rechazar cobro antes de terminar el lavado | Aprobado | 110 |  |
| TC-071 | HU-06 / AC-05 | Registrar un solo pago ante concurrencia | Aprobado | 143 |  |
| TC-072 | HU-06 / AC-05 | Impedir anular o editar un pago | Aprobado | 164 |  |
| TC-073 | HU-07 / AC-01 | Denegar el reporte a otros roles | Aprobado | 2808 |  |
| TC-074 | HU-07 / AC-02 | Consultar un solo día | Aprobado | 115 |  |
| TC-075 | HU-07 / AC-02 | Rechazar inicio mayor que fin | Aprobado | 145 |  |
| TC-076 | HU-07 / AC-02 | Mostrar un rango sin ventas | Aprobado | 207 |  |
| TC-077 | HU-07 / AC-03 | Calcular las comisiones por tipo de vehículo | Aprobado | 540 |  |
| TC-078 | HU-07 / AC-03 | Excluir atenciones no pagadas | Aprobado | 218 |  |
| TC-079 | HU-07 / AC-04 | Cuadrar los totales por todas las vistas | Aprobado | 169 |  |
| TC-080 | HU-07 / AC-05 | Generar el reporte dentro del SLA | Aprobado | 3497 |  |
| TC-081 | HU-08 / AC-01 | Registrar un lavador | Aprobado | 1795 |  |
| TC-082 | HU-08 / AC-01 | Rechazar alta con cero o dos roles | Aprobado | 59 |  |
| TC-083 | HU-08 / AC-01 | Rechazar documento o correo inválidos | Aprobado | 53 |  |
| TC-084 | HU-08 / AC-02 | Rechazar trabajador duplicado | Aprobado | 71 |  |
| TC-085 | HU-08 / AC-03 | Denegar la gestión de usuarios a otros roles | Aprobado | 1677 |  |
| TC-086 | HU-08 / AC-04 | Cambiar la clave temporal en el primer ingreso | Aprobado | 796 |  |
| TC-087 | HU-08 / AC-04 | Bloquear funciones sin cambiar la clave temporal | Aprobado | 72 |  |
| TC-088 | HU-08 / AC-04 | Rechazar clave nueva fuera de la política | Aprobado | 80 |  |
| TC-089 | HU-08 / AC-05 | Restablecer clave por el administrador | Aprobado | 122 |  |
| TC-090 | HU-08 / AC-05 | Impedir autorrecuperación a trabajadores | Aprobado | 75 |  |
| TC-091 | HU-08 / AC-06 | Permitir baja con 3 administradores | Aprobado | 77 |  |
| TC-092 | HU-08 / AC-06 | Impedir quedar con menos de 2 administradores | Aprobado | 46 |  |
| TC-093 | HU-08 / AC-06 | Mantener 2 administradores ante bajas simultáneas | Aprobado | 95 |  |
| TC-094 | HU-08 / AC-07 | Revocar la sesión al dar de baja | Aprobado | 85 |  |
| TC-095 | HU-08 / AC-07 | Reactivar un usuario inactivo | Aprobado | 101 |  |
| TC-096 | HU-08 / AC-08 | Reasignar la reserva a un lavador libre | Aprobado | 124 |  |
| TC-097 | HU-08 / AC-08 | Cancelar la reserva sin lavador libre | Aprobado | 116 |  |
| TC-098 | HU-02 / AC-03 | Respetar el límite diario ante reservas simultáneas | Aprobado | 123 |  |
| TC-099 | HU-02 / AC-01 | Crear una sola reserva ante doble toque o reintento | Aprobado | 86 |  |
| TC-100 | HU-06 / AC-04 | Completar el flujo de la reserva al reporte | Aprobado | 4630 |  |
| TC-101 | HU-07 / AC-03 | Asignar la comisión al lavador tras una reasignación | Aprobado | 126 |  |
| TC-102 | HU-01 / AC-01 | No exponer contraseñas en texto plano | Aprobado | 65 |  |
| TC-103 | HU-02 / AC-05 | Cancelar justo 2 horas antes | Aprobado | 83 |  |
| TC-104 | HU-03 / AC-03 | No enviar SMS si el push se entrega | Aprobado | 67 |  |
| TC-105 | HU-03 / AC-03 | Enviar SMS si el push no responde | Aprobado | 110 |  |
| TC-106 | HU-05 / AC-07 | Crear una sola atención ante doble Guardar sin conexión | Aprobado | 2133 |  |
| TC-107 | HU-05 / AC-09 | Permitir el reescaneo tras un ingreso no guardado | Aprobado | 1938 |  |
| TC-108 | HU-08 / AC-08 | Bloquear la baja solo con autos pendientes | Aprobado | 255 |  |
| TC-109 | HU-05 / AC-01 | Permitir recepción y caja al administrador | Aprobado | 153 |  |
| TC-110 | HU-02 / AC-08 | Consultar las reservas propias | Aprobado | 871 |  |
| TC-111 | HU-06 / AC-03 | Calcular el vuelto en el borde superior | Aprobado | 137 |  |
| TC-112 | HU-08 / AC-04 | Aceptar clave de trabajador de 6 y de 8 caracteres | Aprobado | 116 |  |
| TC-113 | HU-01 / AC-09 | Aceptar el enlace a los 15 minutos exactos | Aprobado | 59 |  |
| TC-114 | HU-02 / AC-05 | Impedir modificar o cancelar la reserva de otro cliente | Aprobado | 137 |  |
| TC-115 | HU-02 / AC-04 | Rechazar modificación a franja llena o lavador ocupado | Aprobado | 189 |  |
| TC-116 | HU-02 / AC-03 | Rechazar mover una reserva a una fecha con el límite diario | Aprobado | 115 |  |
| TC-117 | HU-01 / AC-05 | Crear una sola cuenta ante registros simultáneos | Aprobado | 47 |  |
| TC-118 | HU-02 / AC-04 | No ofrecer un lavador inactivo | Aprobado | 691 |  |
| TC-119 | HU-01 / AC-09 | Rechazar contraseña fuera de política al recuperar | Aprobado | 64 |  |
| TC-120 | HU-03 / AC-03 | No duplicar el aviso si el push responde tarde | Aprobado | 117 |  |
| TC-121 | HU-08 / AC-08 | Reasignar y cancelar varias reservas en una sola baja | Aprobado | 129 |  |
| TC-122 | HU-08 / AC-08 | Conservar el QR de una reserva reasignada | Aprobado | 94 |  |
| TC-123 | HU-01 / AC-10 | Bloquear la cuenta tras 3 intentos fallidos | Aprobado | 119 |  |
| TC-124 | HU-01 / AC-10 | Reiniciar el contador de intentos con un inicio exitoso | Aprobado | 105 |  |
| TC-125 | HU-01 / AC-11 | Limitar a 3 solicitudes de recuperación cada 24 horas | Aprobado | 19 |  |
| TC-126 | HU-01 / AC-11 | Anular los enlaces anteriores al pedir uno nuevo | Aprobado | 27 |  |
| TC-127 | HU-01 / AC-03 | Validar longitud máxima de nombre, apellidos y correo | Aprobado | 52 |  |
| TC-128 | HU-02 / AC-09 | Exigir 3 horas de anticipación para reservar | Aprobado | 179 |  |
| TC-129 | HU-02 / AC-04 | Ofrecer otra franja si no hay lavador libre | Aprobado | 55 |  |
| TC-130 | HU-02 / AC-07 | Mostrar "No asistió" al cliente | Aprobado | 75 |  |
| TC-131 | HU-03 / AC-05 | Mostrar la última hora de actualización sin conexión | Aprobado | 5524 |  |
| TC-132 | HU-03 / AC-06 | Reintentar el SMS hasta 2 veces si el proveedor falla | Aprobado | 99 |  |
| TC-133 | HU-04 / AC-08 | Descartar un cambio offline que genera conflicto | Aprobado | 98 |  |
| TC-134 | HU-05 / AC-05 | Rechazar placa con formato inválido y pasar a mayúsculas | Aprobado | 122 |  |
| TC-136 | HU-05 / AC-06 | Impedir alterar las notas guardadas | Aprobado | 69 |  |
| TC-137 | HU-06 / AC-06 | Reimprimir la boleta sin anular el pago | Aprobado | 223 |  |
| TC-138 | HU-06 / AC-07, AC-11 | Rechazar el cobro sin conexión y cobrar al volver la red | Aprobado | 1704 |  |
| TC-139 | HU-07 / AC-03 | Validar el rango máximo de 31 días | Aprobado | 128 |  |
| TC-140 | HU-07 / AC-05 | Redondear la comisión a 2 decimales (mitad hacia arriba) | Aprobado | 0 |  |
| TC-141 | HU-08 / AC-09 | Vencer la clave temporal a las 48 horas | Aprobado | 119 |  |
| TC-142 | HU-08 / AC-10 | Reenviar los accesos si falla el correo | Aprobado | 79 |  |
| TC-143 | HU-08 / AC-11 | Revocar una tablet reconocida | Aprobado | 50 |  |
| TC-144 | HU-01 / AC-12 | Levantar el bloqueo pasada 1 hora | Aprobado | 62 |  |
| TC-145 | HU-01 / AC-12 | Levantar el bloqueo al cambiar la contraseña con el enlace | Aprobado | 74 |  |
| TC-146 | HU-01 / AC-12 | Enviar un correo de aviso al bloquearse la cuenta | Aprobado | 48 |  |
| TC-147 | HU-01 / AC-12 | Mantener el bloqueo aunque la clave sea correcta | Aprobado | 50 |  |
| TC-148 | HU-01 / AC-13 | Cerrar las sesiones abiertas al cambiar la contraseña | Aprobado | 71 |  |
| TC-149 | HU-01 / AC-13 | Reintentar el correo de recuperación si el servicio falla | Aprobado | 13 |  |
| TC-150 | HU-01 / AC-14 | Mostrar el error y no duplicar la cuenta si el servicio no responde | Aprobado | 1620 |  |
| TC-151 | HU-01 / AC-15 | Rechazar como cliente el documento de un trabajador activo o inactivo | Aprobado | 74 |  |
| TC-152 | HU-01 / AC-16 | Mostrar junto al campo los requisitos de la contraseña y los cumplidos | Aprobado | 497 |  |
| TC-153 | HU-01 / AC-17 | Cumplir p95 menor o igual a 2 s en registro e inicio de sesión | Aprobado | 2815 |  |
| TC-155 | HU-02 / AC-10 | Limitar la franja a los lavadores activos libres | Aprobado | 72 |  |
| TC-157 | HU-02 / AC-11 | Rechazar un QR alterado | Aprobado | 76 |  |
| TC-158 | HU-02 / AC-11 | Identificar cada QR con su reserva | Aprobado | 73 |  |
| TC-159 | HU-02 / AC-12 | Conservar la reserva original y su QR si se rechaza la modificación | Aprobado | 137 |  |
| TC-160 | HU-02 / AC-12 | Excluir las reservas canceladas del máximo diario | Aprobado | 74 |  |
| TC-161 | HU-02 / AC-13 | Revertir "No asistió" y permitir escanear 10 minutos | Aprobado | 103 |  |
| TC-162 | HU-02 / AC-13 | Impedir revertir una atención "Cerrado" | Aprobado | 100 |  |
| TC-163 | HU-02 / AC-13 | Denegar la reversión de "No asistió" a otros roles | Aprobado | 82 |  |
| TC-164 | HU-02 / AC-14 | Cumplir p95 menor o igual a 3 s al crear y modificar reservas | Aprobado | 1345 |  |
| TC-165 | HU-03 / AC-07 | Mostrar cada cambio de estado en la app en 5 s o menos | Aprobado | 621 |  |
| TC-166 | HU-03 / AC-07 | Resincronizar el estado al reconectar la app | Aprobado | 5153 |  |
| TC-167 | HU-03 / AC-08 | Dejar el aviso en AVISO_NO_ENTREGADO si fallan los 3 envíos de SMS | Aprobado | 90 |  |
| TC-168 | HU-03 / AC-08 | Marcar en caja "⚠ Cliente sin notificar" | Aprobado | 600 |  |
| TC-169 | HU-03 / AC-08 | Quitar la marca al cobrar | Aprobado | 105 |  |
| TC-170 | HU-03 / AC-08 | Quitar la marca cuando el cajero confirma que avisó al cliente | Aprobado | 722 |  |
| TC-171 | HU-03 / AC-09 | Medir el SLA del push solo con la tablet sincronizada | Aprobado | 79 |  |
| TC-172 | HU-04 / AC-09 | Rechazar el cambio de una atención "Cerrado" o "No asistió" | Aprobado | 103 |  |
| TC-173 | HU-04 / AC-10 | Mostrar la atención al lavador cuando recepción confirma el ingreso | Aprobado | 2428 |  |
| TC-174 | HU-05 / AC-08 | Buscar la reserva por el documento del cliente | Aprobado | 70 |  |
| TC-175 | HU-05 / AC-08 | Aplicar la ventana del QR a la búsqueda manual | Aprobado | 130 |  |
| TC-176 | HU-05 / AC-09 | Rechazar el reescaneo fuera de la ventana tras un ingreso no guardado | Aprobado | 68 |  |
| TC-177 | HU-05 / AC-10 | Rechazar un ingreso sin reserva de la aplicación | Aprobado | 81 |  |
| TC-178 | HU-06 / AC-08 | Ubicar la atención a cobrar por placa y hora de reserva | Aprobado | 136 |  |
| TC-179 | HU-06 / AC-09 | Emitir la boleta con todos sus datos | Aprobado | 135 |  |
| TC-180 | HU-06 / AC-09 | Numerar las boletas de forma correlativa sin repetir | Aprobado | 227 |  |
| TC-181 | HU-06 / AC-10 | Cancelar el diálogo de pago sin registrar el cobro | Aprobado | 701 |  |
| TC-182 | HU-06 / AC-11 | Registrar la incidencia por caída superior a 5 minutos sin autorizar la entrega | Aprobado | 144 |  |
| TC-184 | HU-06 / AC-12 | Mantener el pago si falla la emisión de la boleta | Aprobado | 164 |  |
| TC-185 | HU-07 / AC-06 | Agrupar los pagos por día en hora de Perú | Aprobado | 133 |  |
| TC-186 | HU-07 / AC-07 | Mostrar la cantidad de atenciones pagadas por lavador | Aprobado | 149 |  |
| TC-187 | HU-07 / AC-08 | Respetar la hora de corte del reporte | Aprobado | 142 |  |
| TC-188 | HU-07 / AC-09 | Deshabilitar "Generar" y mostrar "Reintente" si no hay respuesta en 15 s | Aprobado | 15886 |  |
| TC-189 | HU-08 / AC-12 | Bloquear al trabajador tras 3 intentos fallidos | Aprobado | 107 |  |
| TC-190 | HU-08 / AC-12 | Desbloquear al trabajador restableciendo su clave | Aprobado | 198 |  |
| TC-191 | HU-08 / AC-13 | Rechazar como trabajador el documento de un cliente | Aprobado | 60 |  |
| TC-192 | HU-08 / AC-14 | Revertir la baja completa si falla la reasignación | Aprobado | 118 |  |
| TC-193 | HU-08 / AC-15 | Corregir la atención a un estado anterior con registro y aviso | Aprobado | 180 |  |
| TC-194 | HU-08 / AC-15 | Notificar de nuevo al volver a "Listo para recoger" tras una corrección | Aprobado | 125 |  |
| TC-195 | HU-08 / AC-15 | Rechazar la corrección de una atención "Cerrado" o hacia un estado posterior | Aprobado | 159 |  |
| TC-196 | HU-08 / AC-15 | Denegar la corrección a otros roles y exigir motivo | Aprobado | 135 |  |
| TC-197 | HU-08 / AC-16 | Registrar una tablet reconocida | Aprobado | 98 |  |
| TC-198 | HU-08 / AC-16 | Denegar el registro de tablets a otros roles | Aprobado | 50 |  |
| TC-199 | HU-08 / AC-16 | Crear los 2 primeros administradores y la primera tablet en la carga inicial | Aprobado | 36 |  |
| TC-200 | HU-08 / AC-01 | Crear un solo usuario ante doble toque en "Registrar" | Aprobado | 2144 |  |
| TC-201 | HU-08 / AC-09 | Generar la clave temporal de 8 caracteres alfanuméricos | Aprobado | 337 |  |
| TC-202 | HU-08 / AC-12 | Mantener el bloqueo del trabajador pasada 1 hora | Aprobado | 70 |  |
| TC-203 | HU-07 / AC-03 | Rechazar fechas futuras en el reporte | Aprobado | 122 |  |
| TC-204 | HU-01 / AC-07 | Permitir el inicio de sesión de un cliente desde un dispositivo no reconocido | Aprobado | 51 |  |
| TC-205 | HU-08 / AC-16 | Bloquear el ingreso de recepcionista, cajero y administrador desde una tablet no reconocida | Aprobado | 78 |  |
| TC-206 | HU-05 / AC-08 | Elegir la reserva correcta cuando el cliente tiene dos a la misma hora | Aprobado | 144 |  |
| TC-207 | HU-01 / AC-06 | Devolver la respuesta original si el registro se procesó y la respuesta se perdió | Aprobado | 64 |  |
| TC-208 | HU-06 / AC-04 | Emitir la boleta con documento Carnet de Extranjería | Aprobado | 145 |  |
| TC-209 | HU-02 / AC-13 | Rechazar la reversión de "No asistió" hecha por un rol distinto del administrador | Aprobado | 81 |  |
