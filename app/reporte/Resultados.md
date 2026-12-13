# Resultados de ejecución: Car Wash

Generado: 13/12/2026, 12:16:33 p. m. (hora Perú) · Node v26.15.0

Entorno: local, base SQLite en memoria, reloj controlado y proveedores de correo, SMS y push **simulados**.

| Total | Aprobados | Fallidos | No ejecutados | Sin prueba |
|--:|--:|--:|--:|--:|
| 122 | 122 | 0 | 0 | 0 |

| Historia | Aprobados / Total |
|---|--:|
| HU-01 | 19 / 19 |
| HU-02 | 26 / 26 |
| HU-03 | 9 / 9 |
| HU-04 | 8 / 8 |
| HU-05 | 18 / 18 |
| HU-06 | 12 / 12 |
| HU-07 | 9 / 9 |
| HU-08 | 21 / 21 |

Tiempos medidos (no representan producción):

- hu03.test.js: p99 local con proveedor simulado: 7.4 ms
- hu07.test.js: p99 local de 1000 generaciones: 8.9 ms

| ID | Trazabilidad | Título | Resultado | ms | Detalle |
|---|---|---|---|--:|---|
| TC-001 | HU-01 / AC-01 | Registrar un cliente nuevo con DNI | Aprobado | 1530 |  |
| TC-002 | HU-01 / AC-02 | Aceptar CE en sus longitudes límite | Aprobado | 117 |  |
| TC-003 | HU-01 / AC-02 | Rechazar documentos fuera de longitud | Aprobado | 83 |  |
| TC-004 | HU-01 / AC-03 | Aceptar contraseña de 6 y de 8 caracteres | Aprobado | 98 |  |
| TC-005 | HU-01 / AC-03 | Rechazar contraseña de 5 y de 9 caracteres | Aprobado | 103 |  |
| TC-006 | HU-01 / AC-03 | Rechazar contraseña sin letra, número o carácter especial | Aprobado | 173 |  |
| TC-007 | HU-01 / AC-04 | Rechazar celular o correo con formato inválido | Aprobado | 41 |  |
| TC-008 | HU-01 / AC-05 | Rechazar documento ya registrado | Aprobado | 131 |  |
| TC-009 | HU-01 / AC-05 | Rechazar correo ya registrado en otro documento | Aprobado | 73 |  |
| TC-010 | HU-01 / AC-06 | Crear una sola cuenta ante doble toque | Aprobado | 665 |  |
| TC-011 | HU-01 / AC-07 | Iniciar sesión con credenciales correctas | Aprobado | 52 |  |
| TC-012 | HU-01 / AC-07 | Rechazar contraseña incorrecta | Aprobado | 39 |  |
| TC-013 | HU-01 / AC-08 | Responder igual con correo registrado y no registrado | Aprobado | 19 |  |
| TC-014 | HU-01 / AC-09 | Validar vigencia del enlace de recuperación | Aprobado | 125 |  |
| TC-015 | HU-01 / AC-09 | Rechazar enlace ya utilizado | Aprobado | 59 |  |
| TC-016 | HU-02 / AC-01 | Crear reserva y obtener QR | Aprobado | 254 |  |
| TC-017 | HU-02 / AC-01 | Rechazar tipo de vehículo no permitido | Aprobado | 116 |  |
| TC-018 | HU-02 / AC-02 | Ofrecer solo franjas dentro del horario | Aprobado | 164 |  |
| TC-019 | HU-02 / AC-03 | Aceptar la tercera reserva de una franja | Aprobado | 423 |  |
| TC-020 | HU-02 / AC-03 | Rechazar la cuarta reserva de una franja | Aprobado | 1850 |  |
| TC-021 | HU-02 / AC-03 | Rechazar la tercera reserva diaria del cliente | Aprobado | 116 |  |
| TC-022 | HU-02 / AC-03 | Permitir dos reservas en la misma hora | Aprobado | 105 |  |
| TC-023 | HU-02 / AC-03 | Vender una sola vez el último cupo | Aprobado | 193 |  |
| TC-024 | HU-02 / AC-04 | Impedir elegir un lavador ocupado | Aprobado | 692 |  |
| TC-025 | HU-02 / AC-04 | Exigir la selección de lavador | Aprobado | 129 |  |
| TC-026 | HU-02 / AC-04 | Asignar un lavador una sola vez ante concurrencia | Aprobado | 130 |  |
| TC-027 | HU-02 / AC-05 | Modificar justo 2 horas antes | Aprobado | 122 |  |
| TC-028 | HU-02 / AC-05 | Rechazar modificación y cancelación tardías | Aprobado | 129 |  |
| TC-029 | HU-02 / AC-06 | Invalidar el QR anterior al modificar | Aprobado | 157 |  |
| TC-030 | HU-02 / AC-06 | Invalidar el QR al cancelar | Aprobado | 252 |  |
| TC-031 | HU-02 / AC-07 | Marcar inasistencia después de 10 minutos | Aprobado | 207 |  |
| TC-032 | HU-05 / AC-07 | Impedir el escaneo sin conexión | Aprobado | 1944 |  |
| TC-033 | HU-02 / AC-08 | Impedir consultar reservas de otro cliente | Aprobado | 208 |  |
| TC-034 | HU-02 / AC-01 | Exigir sesión para reservar | Aprobado | 263 |  |
| TC-035 | HU-03 / AC-01 | Reflejar cada estado en la app del cliente | Aprobado | 1972 |  |
| TC-036 | HU-03 / AC-02 | Entregar push dentro del SLA | Aprobado | 1932 |  |
| TC-037 | HU-03 / AC-03 | Enviar SMS si el push no está permitido | Aprobado | 86 |  |
| TC-038 | HU-03 / AC-03 | Enviar SMS si falla el proveedor de push | Aprobado | 86 |  |
| TC-039 | HU-03 / AC-03 | No duplicar el aviso ante reprocesos | Aprobado | 78 |  |
| TC-040 | HU-03 / AC-04 | Impedir ver la atención de otro cliente | Aprobado | 95 |  |
| TC-041 | HU-04 / AC-01 | Mostrar solo las atenciones asignadas | Aprobado | 1819 |  |
| TC-042 | HU-04 / AC-01 | Bloquear el ingreso desde un dispositivo no reconocido | Aprobado | 151 |  |
| TC-043 | HU-04 / AC-02 | Avanzar en la secuencia completa | Aprobado | 161 |  |
| TC-044 | HU-04 / AC-02 | Rechazar saltos, retrocesos y cierre manual | Aprobado | 504 |  |
| TC-045 | HU-04 / AC-02 | Impedir modificar atención ajena | Aprobado | 214 |  |
| TC-046 | HU-04 / AC-03 | No persistir un estado sin Guardar | Aprobado | 1078 |  |
| TC-047 | HU-04 / AC-03 | Aplicar una vez el doble toque en Guardar | Aprobado | 854 |  |
| TC-048 | HU-04 / AC-04 | Sincronizar estados guardados sin conexión | Aprobado | 2443 |  |
| TC-049 | HU-05 / AC-01 | Denegar recepción a cajero y lavador | Aprobado | 1334 |  |
| TC-050 | HU-05 / AC-02 | Registrar el ingreso con evidencia | Aprobado | 232 |  |
| TC-051 | HU-05 / AC-02 | Aceptar escaneo en los bordes de la ventana | Aprobado | 124 |  |
| TC-052 | HU-05 / AC-02 | Rechazar escaneo fuera de la ventana | Aprobado | 108 |  |
| TC-053 | HU-05 / AC-03 | Rechazar QR reutilizado | Aprobado | 102 |  |
| TC-054 | HU-05 / AC-03 | Crear una atención ante escaneo en dos tablets | Aprobado | 131 |  |
| TC-055 | HU-05 / AC-04 | Exigir la placa | Aprobado | 713 |  |
| TC-056 | HU-05 / AC-04 | Validar longitud y formato de la placa | Aprobado | 118 |  |
| TC-057 | HU-05 / AC-05 | Aceptar ingreso sin fotos ni nota | Aprobado | 103 |  |
| TC-058 | HU-05 / AC-05 | Aceptar los máximos de fotos y nota | Aprobado | 590 |  |
| TC-059 | HU-05 / AC-05 | Rechazar cantidad o nota excedida | Aprobado | 137 |  |
| TC-060 | HU-05 / AC-05 | Rechazar formato o peso no permitido | Aprobado | 239 |  |
| TC-061 | HU-05 / AC-06 | Impedir alterar fotografías guardadas | Aprobado | 120 |  |
| TC-062 | HU-05 / AC-07 | Sincronizar el ingreso guardado sin conexión | Aprobado | 4467 |  |
| TC-063 | HU-06 / AC-01 | Calcular las 6 tarifas | Aprobado | 2204 |  |
| TC-064 | HU-06 / AC-01 | Ignorar un monto alterado por el cliente | Aprobado | 135 |  |
| TC-065 | HU-06 / AC-02 | Denegar caja a roles no autorizados | Aprobado | 132 |  |
| TC-066 | HU-06 / AC-03 | Cobrar con monto exacto | Aprobado | 121 |  |
| TC-067 | HU-06 / AC-03 | Calcular el vuelto | Aprobado | 148 |  |
| TC-068 | HU-06 / AC-03 | Rechazar efectivo insuficiente | Aprobado | 134 |  |
| TC-069 | HU-06 / AC-04 | Registrar pago, emitir boleta y cerrar | Aprobado | 811 |  |
| TC-070 | HU-06 / AC-04 | Rechazar cobro antes de terminar el lavado | Aprobado | 154 |  |
| TC-071 | HU-06 / AC-05 | Registrar un solo pago ante concurrencia | Aprobado | 185 |  |
| TC-072 | HU-06 / AC-05 | Impedir anular o editar un pago | Aprobado | 206 |  |
| TC-073 | HU-07 / AC-01 | Denegar el reporte a otros roles | Aprobado | 3428 |  |
| TC-074 | HU-07 / AC-02 | Consultar un solo día | Aprobado | 87 |  |
| TC-075 | HU-07 / AC-02 | Rechazar inicio mayor que fin | Aprobado | 159 |  |
| TC-076 | HU-07 / AC-02 | Mostrar un rango sin ventas | Aprobado | 212 |  |
| TC-077 | HU-07 / AC-03 | Calcular las comisiones por tipo de vehículo | Aprobado | 418 |  |
| TC-078 | HU-07 / AC-03 | Excluir atenciones no pagadas | Aprobado | 239 |  |
| TC-079 | HU-07 / AC-04 | Cuadrar los totales por todas las vistas | Aprobado | 152 |  |
| TC-080 | HU-07 / AC-05 | Generar el reporte dentro del SLA | Aprobado | 4024 |  |
| TC-081 | HU-08 / AC-01 | Registrar un lavador | Aprobado | 2537 |  |
| TC-082 | HU-08 / AC-01 | Rechazar alta con cero o dos roles | Aprobado | 95 |  |
| TC-083 | HU-08 / AC-01 | Rechazar documento o correo inválidos | Aprobado | 65 |  |
| TC-084 | HU-08 / AC-02 | Rechazar trabajador duplicado | Aprobado | 70 |  |
| TC-085 | HU-08 / AC-03 | Denegar la gestión de usuarios a otros roles | Aprobado | 1752 |  |
| TC-086 | HU-08 / AC-04 | Cambiar la clave temporal en el primer ingreso | Aprobado | 714 |  |
| TC-087 | HU-08 / AC-04 | Bloquear funciones sin cambiar la clave temporal | Aprobado | 56 |  |
| TC-088 | HU-08 / AC-04 | Rechazar clave nueva fuera de la política | Aprobado | 65 |  |
| TC-089 | HU-08 / AC-05 | Restablecer clave por el administrador | Aprobado | 114 |  |
| TC-090 | HU-08 / AC-05 | Impedir autorrecuperación a trabajadores | Aprobado | 73 |  |
| TC-091 | HU-08 / AC-06 | Permitir baja con 3 administradores | Aprobado | 68 |  |
| TC-092 | HU-08 / AC-06 | Impedir quedar con menos de 2 administradores | Aprobado | 50 |  |
| TC-093 | HU-08 / AC-06 | Mantener 2 administradores ante bajas simultáneas | Aprobado | 80 |  |
| TC-094 | HU-08 / AC-07 | Revocar la sesión al dar de baja | Aprobado | 97 |  |
| TC-095 | HU-08 / AC-07 | Reactivar un usuario inactivo | Aprobado | 132 |  |
| TC-096 | HU-08 / AC-08 | Reasignar la reserva a un lavador libre | Aprobado | 132 |  |
| TC-097 | HU-08 / AC-08 | Cancelar la reserva sin lavador libre | Aprobado | 139 |  |
| TC-098 | HU-02 / AC-03 | Respetar el límite diario ante reservas simultáneas | Aprobado | 155 |  |
| TC-099 | HU-02 / AC-01 | Crear una sola reserva ante doble toque o reintento | Aprobado | 120 |  |
| TC-100 | HU-06 / AC-04 | Completar el flujo de la reserva al reporte | Aprobado | 3954 |  |
| TC-101 | HU-07 / AC-03 | Asignar la comisión al lavador tras una reasignación | Aprobado | 134 |  |
| TC-102 | HU-01 / AC-01 | No exponer contraseñas en texto plano | Aprobado | 42 |  |
| TC-103 | HU-02 / AC-05 | Cancelar justo 2 horas antes | Aprobado | 173 |  |
| TC-104 | HU-03 / AC-03 | No enviar SMS si el push se entrega | Aprobado | 105 |  |
| TC-105 | HU-03 / AC-03 | Enviar SMS si el push no responde | Aprobado | 103 |  |
| TC-106 | HU-05 / AC-07 | Crear una sola atención ante doble Guardar sin conexión | Aprobado | 1210 |  |
| TC-107 | HU-05 / AC-03 | Rechazar el reescaneo tras un ingreso abandonado | Aprobado | 2084 |  |
| TC-108 | HU-08 / AC-08 | Bloquear la baja solo con autos pendientes | Aprobado | 283 |  |
| TC-109 | HU-05 / AC-01 | Permitir recepción y caja al administrador | Aprobado | 182 |  |
| TC-110 | HU-02 / AC-08 | Consultar las reservas propias | Aprobado | 698 |  |
| TC-111 | HU-06 / AC-03 | Calcular el vuelto en el borde superior | Aprobado | 148 |  |
| TC-112 | HU-08 / AC-04 | Aceptar clave de trabajador de 6 y de 8 caracteres | Aprobado | 122 |  |
| TC-113 | HU-01 / AC-09 | Aceptar el enlace a los 15 minutos exactos | Aprobado | 42 |  |
| TC-114 | HU-02 / AC-05 | Impedir modificar o cancelar la reserva de otro cliente | Aprobado | 108 |  |
| TC-115 | HU-02 / AC-04 | Rechazar modificación a franja llena o lavador ocupado | Aprobado | 164 |  |
| TC-116 | HU-02 / AC-03 | Rechazar mover una reserva a una fecha con el límite diario | Aprobado | 90 |  |
| TC-117 | HU-01 / AC-05 | Crear una sola cuenta ante registros simultáneos | Aprobado | 72 |  |
| TC-118 | HU-02 / AC-04 | No ofrecer un lavador inactivo | Aprobado | 707 |  |
| TC-119 | HU-01 / AC-09 | Rechazar contraseña fuera de política al recuperar | Aprobado | 131 |  |
| TC-120 | HU-03 / AC-03 | No duplicar el aviso si el push responde tarde | Aprobado | 81 |  |
| TC-121 | HU-08 / AC-08 | Reasignar y cancelar varias reservas en una sola baja | Aprobado | 139 |  |
| TC-122 | HU-08 / AC-08 | Conservar el QR de una reserva reasignada | Aprobado | 121 |  |
