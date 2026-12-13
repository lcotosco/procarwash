# Estrategia Risk-Based Testing: Car Wash

**Fecha:** 2026-12-11 · **Evaluado:** matriz de casos de prueba funcionales de [Criterios-y-Casos-HU-Carwash.md](Criterios-y-Casos-HU-Carwash.md) · **Apoyo:** [HU-Carwash.md](HU-Carwash.md), [Auditoria-HU-Carwash-v22.md](Auditoria-HU-Carwash-v22.md)

## Veredicto

**Matriz corregida y ampliada a 122 casos, lista para ejecutar.** Las reglas de TC-107 y TC-108 se confirmaron el 2026-12-11.

## 1. Contexto y restricciones

- **Sistema:** gestión de lavado de autos (app del cliente y tablets del personal), HU-01 a HU-08.
- **Restricción de tiempo:** no se indicó. Las horas son una estimación de una pasada de ejecución: P1 0,75 h, P2 0,5 h, P3 0,25 h, P4 0,1 h. No incluyen automatización, preparación de entornos ni repruebas.
- **Calibración de P:** todo el sistema es nuevo, así que P se diferencia por complejidad técnica: 5 = concurrencia, offline o manejo de proveedores externos; 4 = varias reglas o componentes; 3 = lógica de negocio acotada; 2 = validación simple.
- **Puntajes:** son un juicio de QA sobre los documentos, sin historial de defectos. Conviene validarlos con el Product Owner y el Tech Lead.

## 2. Resumen de riesgo

| Prioridad | Casos | % de casos | Horas | % del esfuerzo |
|---|--:|--:|--:|--:|
| P1 | 30 | 24.6% | 22.5 | 39.1% |
| P2 | 52 | 42.6% | 26 | 45.1% |
| P3 | 34 | 27.9% | 8.5 | 14.8% |
| P4 | 6 | 4.9% | 0.6 | 1.0% |
| **Total** | **122** | **100%** | **57.6** | **100%** |

### Por historia (ordenado por riesgo medio)

| HU | Casos | P1 | P2 | P3 | P4 | R medio | Horas |
|---|--:|--:|--:|--:|--:|--:|--:|
| HU-06 | 12 | 3 | 8 | 1 | 0 | 15.4 | 6.5 |
| HU-03 | 9 | 1 | 7 | 1 | 0 | 13.7 | 4.5 |
| HU-04 | 8 | 2 | 3 | 2 | 1 | 13.5 | 3.6 |
| HU-02 | 26 | 10 | 8 | 7 | 1 | 13.4 | 13.35 |
| HU-07 | 9 | 3 | 3 | 1 | 2 | 12.7 | 4.2 |
| HU-05 | 18 | 4 | 6 | 6 | 2 | 12.1 | 7.7 |
| HU-08 | 21 | 4 | 8 | 9 | 0 | 11.4 | 9.25 |
| HU-01 | 19 | 3 | 9 | 7 | 0 | 10.9 | 8.5 |

## 3. Matriz de priorización RBT

| Orden | ID | HU | Caso | I | P | R | Nivel / Prioridad | Horas | Estrategia QA | Justificación |
|--:|---|---|---|--:|--:|--:|---|--:|---|---|
| 1 | TC-023 | HU-02 | Vender una sola vez el último cupo | 5 | 5 | 25 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Sobreventa por condición de carrera (RNF-01) |
| 2 | TC-026 | HU-02 | Asignar un lavador una sola vez ante concurrencia | 5 | 5 | 25 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Doble asignación por carrera (RNF-01) |
| 3 | TC-048 | HU-04 | Sincronizar estados guardados sin conexión | 5 | 5 | 25 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | RNF-02: cola offline, orden y persistencia |
| 4 | TC-062 | HU-05 | Sincronizar el ingreso guardado sin conexión | 5 | 5 | 25 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | RNF-02: pérdida de la evidencia de daños |
| 5 | TC-071 | HU-06 | Registrar un solo pago ante concurrencia | 5 | 5 | 25 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Doble cobro sin anulación posible |
| 6 | TC-016 | HU-02 | Crear reserva y obtener QR | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Flujo que origina los ingresos; varias reglas combinadas |
| 7 | TC-029 | HU-02 | Invalidar el QR anterior al modificar | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Un QR antiguo válido permitiría doble atención |
| 8 | TC-042 | HU-04 | Bloquear el ingreso desde un dispositivo no reconocido | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Control de dispositivo sin mecanismo de registro definido |
| 9 | TC-050 | HU-05 | Registrar el ingreso con evidencia | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Inicio de toda atención; QR, fotos y placa |
| 10 | TC-069 | HU-06 | Registrar pago, emitir boleta y cerrar | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Registro del ingreso, boleta (tributario) y cierre |
| 11 | TC-077 | HU-07 | Calcular las comisiones por tipo de vehículo | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Pago de incentivos; porcentajes y redondeo |
| 12 | TC-079 | HU-07 | Cuadrar los totales por todas las vistas | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Cuadre de caja; agregaciones múltiples |
| 13 | TC-094 | HU-08 | Revocar la sesión al dar de baja | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Ex trabajador con sesión activa |
| 14 | TC-100 | HU-06 | Completar el flujo de la reserva al reporte | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Valida el negocio completo entre todos los módulos |
| 15 | TC-101 | HU-07 | Asignar la comisión al lavador tras una reasignación | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Pago de comisión a quien no lavó |
| 16 | TC-106 | HU-05 | Crear una sola atención ante doble Guardar sin conexión | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Atención duplicada desde la cola offline |
| 17 | TC-054 | HU-05 | Crear una atención ante escaneo en dos tablets | 4 | 5 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Carrera entre dos tablets |
| 18 | TC-096 | HU-08 | Reasignar la reserva a un lavador libre | 4 | 5 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Reasignación y notificación por dos canales |
| 19 | TC-097 | HU-08 | Cancelar la reserva sin lavador libre | 4 | 5 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Cancelación, QR y notificación por dos canales |
| 20 | TC-114 | HU-02 | Impedir modificar o cancelar la reserva de otro cliente | 5 | 4 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Alteración de reservas ajenas (IDOR de escritura) |
| 21 | TC-117 | HU-01 | Crear una sola cuenta ante registros simultáneos | 4 | 5 | 20 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Carrera sobre la unicidad del documento (RNF-01) |
| 22 | TC-010 | HU-01 | Crear una sola cuenta ante doble toque | 4 | 4 | 16 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Cuentas duplicadas; idempotencia nueva |
| 23 | TC-014 | HU-01 | Validar vigencia del enlace de recuperación | 4 | 4 | 16 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Toma de cuenta; reloj y servicio de correo externo |
| 24 | TC-024 | HU-02 | Impedir elegir un lavador ocupado | 4 | 4 | 16 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Doble asignación del lavador |
| 25 | TC-030 | HU-02 | Invalidar el QR al cancelar | 4 | 4 | 16 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | QR anulado aceptado y cupo mal liberado |
| 26 | TC-035 | HU-03 | Reflejar cada estado en la app del cliente | 4 | 4 | 16 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | RF-02: canal en tiempo real nuevo |
| 27 | TC-093 | HU-08 | Mantener 2 administradores ante bajas simultáneas | 4 | 4 | 16 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Carrera sobre el mínimo de administradores |
| 28 | TC-098 | HU-02 | Respetar el límite diario ante reservas simultáneas | 4 | 4 | 16 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Carrera sobre el límite diario (RNF-01) |
| 29 | TC-099 | HU-02 | Crear una sola reserva ante doble toque o reintento | 4 | 4 | 16 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Reservas duplicadas; idempotencia nueva |
| 30 | TC-115 | HU-02 | Rechazar modificación a franja llena o lavador ocupado | 4 | 4 | 16 | Crítico (P1) | 0.75 | Exhaustiva y automatizada | Pérdida de la reserva original o sobreventa al modificar |
| 31 | TC-001 | HU-01 | Registrar un cliente nuevo con DNI | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Puerta de entrada al servicio; formulario nuevo con varias validaciones |
| 32 | TC-008 | HU-01 | Rechazar documento ya registrado | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Identidad duplicada (PII); depende de índice único |
| 33 | TC-015 | HU-01 | Rechazar enlace ya utilizado | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Reutilizar el enlace permite tomar la cuenta |
| 34 | TC-033 | HU-02 | Impedir consultar reservas de otro cliente | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Exposición de datos de otro cliente (IDOR) |
| 35 | TC-040 | HU-03 | Impedir ver la atención de otro cliente | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Exposición de datos de otro cliente (IDOR) |
| 36 | TC-043 | HU-04 | Avanzar en la secuencia completa | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Sin avance no hay cobro ni comisión |
| 37 | TC-045 | HU-04 | Impedir modificar atención ajena | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Altera el avance de otro y su comisión |
| 38 | TC-053 | HU-05 | Rechazar QR reutilizado | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Doble atención y doble comisión |
| 39 | TC-061 | HU-05 | Impedir alterar fotografías guardadas | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Evidencia ante reclamos; inmutabilidad |
| 40 | TC-063 | HU-06 | Calcular las 6 tarifas | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Importe cobrado en todas las ventas |
| 41 | TC-064 | HU-06 | Ignorar un monto alterado por el cliente | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Fraude por monto manipulado |
| 42 | TC-066 | HU-06 | Cobrar con monto exacto | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Cuadre de caja |
| 43 | TC-067 | HU-06 | Calcular el vuelto | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Vuelto errado es pérdida directa |
| 44 | TC-068 | HU-06 | Rechazar efectivo insuficiente | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Pérdida directa; regla aprobada el 2026-12-12 |
| 45 | TC-072 | HU-06 | Impedir anular o editar un pago | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Fraude en caja; inmutabilidad |
| 46 | TC-078 | HU-07 | Excluir atenciones no pagadas | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Comisiones pagadas sin ingreso |
| 47 | TC-085 | HU-08 | Denegar la gestión de usuarios a otros roles | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Escalamiento de privilegios |
| 48 | TC-087 | HU-08 | Bloquear funciones sin cambiar la clave temporal | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Clave enviada por correo utilizable sin cambio |
| 49 | TC-107 | HU-05 | Rechazar el reescaneo tras un ingreso abandonado | 5 | 3 | 15 | Alto (P2) | 0.5 | Completa por API/UI | QR consumido al escanear; cliente sin atención si se abandona el ingreso |
| 50 | TC-036 | HU-03 | Entregar push dentro del SLA | 3 | 5 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Hay alternativa (consultar la app); proveedor push externo |
| 51 | TC-038 | HU-03 | Enviar SMS si falla el proveedor de push | 3 | 5 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Manejo de fallo entre dos proveedores externos |
| 52 | TC-105 | HU-03 | Enviar SMS si el push no responde | 3 | 5 | 15 | Alto (P2) | 0.5 | Completa por API/UI | El cliente no se entera; manejo de espera |
| 53 | TC-120 | HU-03 | No duplicar el aviso si el push responde tarde | 3 | 5 | 15 | Alto (P2) | 0.5 | Completa por API/UI | Aviso duplicado entre dos proveedores externos |
| 54 | TC-009 | HU-01 | Rechazar correo ya registrado en otro documento | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | El correo es el canal de recuperación de la cuenta |
| 55 | TC-013 | HU-01 | Responder igual con correo registrado y no registrado | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Enumeración de cuentas (PII) |
| 56 | TC-019 | HU-02 | Aceptar la tercera reserva de una franja | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Pérdida de venta si se bloquea el tercer cupo |
| 57 | TC-020 | HU-02 | Rechazar la cuarta reserva de una franja | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Sobreventa de la franja |
| 58 | TC-028 | HU-02 | Rechazar modificación y cancelación tardías | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Cambios tardíos dejan cupos sin vender |
| 59 | TC-032 | HU-05 | Impedir el escaneo sin conexión | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Atención iniciada sin validar el QR; bloqueo simple |
| 60 | TC-044 | HU-04 | Rechazar saltos, retrocesos y cierre manual | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Máquina de estados; un cierre manual evita el cobro |
| 61 | TC-051 | HU-05 | Aceptar escaneo en los bordes de la ventana | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Rechazar clientes puntuales; frontera horaria |
| 62 | TC-070 | HU-06 | Rechazar cobro antes de terminar el lavado | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Cobro de servicio no terminado |
| 63 | TC-074 | HU-07 | Consultar un solo día | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Corte diario sensible a zona horaria |
| 64 | TC-081 | HU-08 | Registrar un lavador | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Sin cuenta el trabajador no opera; correo externo |
| 65 | TC-089 | HU-08 | Restablecer clave por el administrador | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Única vía de recuperación del trabajador |
| 66 | TC-092 | HU-08 | Impedir quedar con menos de 2 administradores | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Quedar sin administración |
| 67 | TC-108 | HU-08 | Bloquear la baja solo con autos pendientes | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Atención y comisión sin responsable; regla por estado |
| 68 | TC-031 | HU-02 | Marcar inasistencia después de 10 minutos | 3 | 4 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Proceso programado dependiente del reloj |
| 69 | TC-037 | HU-03 | Enviar SMS si el push no está permitido | 3 | 4 | 12 | Alto (P2) | 0.5 | Completa por API/UI | El cliente no se entera; integración SMS externa |
| 70 | TC-058 | HU-05 | Aceptar los máximos de fotos y nota | 3 | 4 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Subida de 30 MB en red de pista |
| 71 | TC-104 | HU-03 | No enviar SMS si el push se entrega | 3 | 4 | 12 | Alto (P2) | 0.5 | Completa por API/UI | SMS duplicado o push ausente; proveedor externo |
| 72 | TC-116 | HU-02 | Rechazar mover una reserva a una fecha con el límite diario | 3 | 4 | 12 | Alto (P2) | 0.5 | Completa por API/UI | La modificación puede eludir el límite diario |
| 73 | TC-118 | HU-02 | No ofrecer un lavador inactivo | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Reserva asignada a quien ya no trabaja |
| 74 | TC-119 | HU-01 | Rechazar contraseña fuera de política al recuperar | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | La recuperación puede saltarse la política de clave |
| 75 | TC-121 | HU-08 | Reasignar y cancelar varias reservas en una sola baja | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | Baja con resultados mixtos puede dejar reservas huérfanas |
| 76 | TC-122 | HU-08 | Conservar el QR de una reserva reasignada | 4 | 3 | 12 | Alto (P2) | 0.5 | Completa por API/UI | El cliente reasignado puede quedar sin ingresar |
| 77 | TC-011 | HU-01 | Iniciar sesión con credenciales correctas | 5 | 2 | 10 | Alto (P2) | 0.5 | Completa por API/UI | Sin login no hay reservas; flujo estándar |
| 78 | TC-012 | HU-01 | Rechazar contraseña incorrecta | 5 | 2 | 10 | Alto (P2) | 0.5 | Completa por API/UI | Acceso no autorizado a datos personales |
| 79 | TC-034 | HU-02 | Exigir sesión para reservar | 5 | 2 | 10 | Alto (P2) | 0.5 | Completa por API/UI | Reserva anónima; control estándar |
| 80 | TC-065 | HU-06 | Denegar caja a roles no autorizados | 5 | 2 | 10 | Alto (P2) | 0.5 | Completa por API/UI | Cobro por rol no autorizado |
| 81 | TC-073 | HU-07 | Denegar el reporte a otros roles | 5 | 2 | 10 | Alto (P2) | 0.5 | Completa por API/UI | Exposición financiera; control estándar |
| 82 | TC-102 | HU-01 | No exponer contraseñas en texto plano | 5 | 2 | 10 | Alto (P2) | 0.5 | Completa por API/UI | Exposición de credenciales (RNF-04) |
| 83 | TC-018 | HU-02 | Ofrecer solo franjas dentro del horario | 3 | 3 | 9 | Medio (P3) | 0.25 | Ejecución simple | Reservas fuera de horario; manejo de hora Perú |
| 84 | TC-021 | HU-02 | Rechazar la tercera reserva diaria del cliente | 3 | 3 | 9 | Medio (P3) | 0.25 | Ejecución simple | Acaparamiento de cupos; conteo por día |
| 85 | TC-022 | HU-02 | Permitir dos reservas en la misma hora | 3 | 3 | 9 | Medio (P3) | 0.25 | Ejecución simple | Caso permitido que una validación estricta puede bloquear |
| 86 | TC-027 | HU-02 | Modificar justo 2 horas antes | 3 | 3 | 9 | Medio (P3) | 0.25 | Ejecución simple | Frontera horaria exacta |
| 87 | TC-047 | HU-04 | Aplicar una vez el doble toque en Guardar | 3 | 3 | 9 | Medio (P3) | 0.25 | Ejecución simple | Registro duplicado de estado |
| 88 | TC-052 | HU-05 | Rechazar escaneo fuera de la ventana | 3 | 3 | 9 | Medio (P3) | 0.25 | Ejecución simple | Atenciones fuera de ventana |
| 89 | TC-060 | HU-05 | Rechazar formato o peso no permitido | 3 | 3 | 9 | Medio (P3) | 0.25 | Ejecución simple | Validación de tipo y peso de archivo |
| 90 | TC-080 | HU-07 | Generar el reporte dentro del SLA | 3 | 3 | 9 | Medio (P3) | 0.25 | Ejecución simple | Demora tolerable; volumen sin definir |
| 91 | TC-103 | HU-02 | Cancelar justo 2 horas antes | 3 | 3 | 9 | Medio (P3) | 0.25 | Ejecución simple | Frontera horaria exacta |
| 92 | TC-006 | HU-01 | Rechazar contraseña sin letra, número o carácter especial | 4 | 2 | 8 | Medio (P3) | 0.25 | Ejecución simple | Claves débiles sin segundo factor |
| 93 | TC-041 | HU-04 | Mostrar solo las atenciones asignadas | 4 | 2 | 8 | Medio (P3) | 0.25 | Ejecución simple | Lavar el auto equivocado; consulta filtrada |
| 94 | TC-049 | HU-05 | Denegar recepción a cajero y lavador | 4 | 2 | 8 | Medio (P3) | 0.25 | Ejecución simple | Control por rol estándar |
| 95 | TC-082 | HU-08 | Rechazar alta con cero o dos roles | 4 | 2 | 8 | Medio (P3) | 0.25 | Ejecución simple | Privilegios mal asignados |
| 96 | TC-084 | HU-08 | Rechazar trabajador duplicado | 4 | 2 | 8 | Medio (P3) | 0.25 | Ejecución simple | Identidad duplicada |
| 97 | TC-086 | HU-08 | Cambiar la clave temporal en el primer ingreso | 4 | 2 | 8 | Medio (P3) | 0.25 | Ejecución simple | Bloquea al trabajador nuevo |
| 98 | TC-090 | HU-08 | Impedir autorrecuperación a trabajadores | 4 | 2 | 8 | Medio (P3) | 0.25 | Ejecución simple | Vía de recuperación no permitida |
| 99 | TC-111 | HU-06 | Calcular el vuelto en el borde superior | 4 | 2 | 8 | Medio (P3) | 0.25 | Ejecución simple | Vuelto errado en la frontera |
| 100 | TC-039 | HU-03 | No duplicar el aviso ante reprocesos | 2 | 4 | 8 | Medio (P3) | 0.25 | Ejecución simple | Molestia y costo de SMS; reintentos |
| 101 | TC-002 | HU-01 | Aceptar CE en sus longitudes límite | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Solo afecta a clientes con CE; validación de longitud |
| 102 | TC-003 | HU-01 | Rechazar documentos fuera de longitud | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Datos de identidad erróneos; validación simple |
| 103 | TC-004 | HU-01 | Aceptar contraseña de 6 y de 8 caracteres | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Bloquea el alta si falla; validación simple |
| 104 | TC-005 | HU-01 | Rechazar contraseña de 5 y de 9 caracteres | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Política de clave; validación simple |
| 105 | TC-007 | HU-01 | Rechazar celular o correo con formato inválido | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Un celular errado anula el respaldo por SMS |
| 106 | TC-025 | HU-02 | Exigir la selección de lavador | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Campo obligatorio |
| 107 | TC-055 | HU-05 | Exigir la placa | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Campo obligatorio |
| 108 | TC-057 | HU-05 | Aceptar ingreso sin fotos ni nota | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Caso frecuente; lógica simple |
| 109 | TC-083 | HU-08 | Rechazar documento o correo inválidos | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Validación simple |
| 110 | TC-088 | HU-08 | Rechazar clave nueva fuera de la política | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Política de clave |
| 111 | TC-091 | HU-08 | Permitir baja con 3 administradores | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Operación administrativa simple |
| 112 | TC-095 | HU-08 | Reactivar un usuario inactivo | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Reactivación simple |
| 113 | TC-109 | HU-05 | Permitir recepción y caja al administrador | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Control por rol |
| 114 | TC-110 | HU-02 | Consultar las reservas propias | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Consulta simple filtrada |
| 115 | TC-112 | HU-08 | Aceptar clave de trabajador de 6 y de 8 caracteres | 3 | 2 | 6 | Medio (P3) | 0.25 | Ejecución simple | Política de clave |
| 116 | TC-113 | HU-01 | Aceptar el enlace a los 15 minutos exactos | 2 | 3 | 6 | Medio (P3) | 0.25 | Ejecución simple | Frontera de tiempo con poco impacto |
| 117 | TC-017 | HU-02 | Rechazar tipo de vehículo no permitido | 2 | 2 | 4 | Bajo (P4) | 0.1 | Smoke o diferir | Solo posible por API; enumeración cerrada |
| 118 | TC-046 | HU-04 | No persistir un estado sin Guardar | 2 | 2 | 4 | Bajo (P4) | 0.1 | Smoke o diferir | Comportamiento de interfaz |
| 119 | TC-056 | HU-05 | Validar longitud y formato de la placa | 2 | 2 | 4 | Bajo (P4) | 0.1 | Smoke o diferir | Formato de placa |
| 120 | TC-059 | HU-05 | Rechazar cantidad o nota excedida | 2 | 2 | 4 | Bajo (P4) | 0.1 | Smoke o diferir | Validación de límites |
| 121 | TC-075 | HU-07 | Rechazar inicio mayor que fin | 2 | 2 | 4 | Bajo (P4) | 0.1 | Smoke o diferir | Validación simple |
| 122 | TC-076 | HU-07 | Mostrar un rango sin ventas | 2 | 2 | 4 | Bajo (P4) | 0.1 | Smoke o diferir | Reporte vacío |

## 4. Correcciones aplicadas a la matriz

| Caso | Corrección |
|---|---|
| TC-029, TC-030 | El QR antiguo se escanea dentro de la ventana original y se exige un código propio (QR_REVOKED). |
| TC-023 | Se acepta SLOT_FULL o WASHER_NOT_AVAILABLE y se verifica que la franja queda con 3. |
| TC-079 | Verifica totales por día y comisiones, incluido el lavador inactivo. |
| TC-088 | Reclasificado como negativo por partición; las fronteras válidas están en TC-112. |
| TC-004 | Datos completos para ambas cuentas. |
| TC-003, TC-006, TC-007, TC-056 | Iteraciones numeradas con veredicto independiente. |
| TC-080 | 1000 mediciones para el p99. |
| Casos con hora fija | Nuevo supuesto 10: reloj controlable en el entorno de pruebas. |

**Revisión SBTM del 2026-12-12** ([informe](Exploratorio-SBTM-HU-Carwash.md)): se corrigieron 21 casos (entre ellos TC-030, 031, 064, 095 y 113), TC-032 pasó a HU-05, TC-107 cubre ahora el ingreso abandonado y TC-108 bloquea la baja con autos "En espera", "En lavado" o "En secado" y la permite en "Listo para recoger". Los puntajes no cambian.

**Aprobación:** las propuestas de la matriz quedaron aprobadas el 2026-12-12 y ya son criterio de fallo.

## 5. Casos agregados

TC-098 a TC-113 ya están en la matriz y en el CSV, e incluidos en las secciones 2 y 3. TC-032, TC-107 y TC-108 se ajustaron a las reglas confirmadas: escaneo solo con conexión, "QR no disponible" y bloqueo de baja mientras el lavador está lavando (ampliado el 2026-12-12 a "En espera"; "Listo para recoger" no bloquea).

TC-114 a TC-122 se agregaron el 2026-12-12 para cubrir los huecos G-01 y G-04 a G-09 de la revisión SBTM.

## 6. Distribución del esfuerzo y riesgo residual

- **P1 + P2:** 48.5 h de 57.6 h (84.2%). Supera la guía de 65 a 80% porque el sistema es nuevo y concentra dinero, datos personales y operación offline.
- **Orden de ejecución:** (1) cobro, concurrencia y offline: TC-071, 023, 026, 048, 062; (2) resto de P1; (3) P2; (4) P3 y P4.
- **Si hay que recortar:** primero P4 (6 casos, 0.6 h), luego P3 (34 casos, 8.5 h) reemplazado por una sesión exploratoria de 30 min por HU. P1 no se recorta.
- **Riesgo residual al diferir P3 y P4:** defectos en validaciones de formulario, límites de archivo y horario, y flujos administrativos simples.
- **Sin cobertura:** conflictos de sincronización, límite de intentos de login y de solicitudes de recuperación (fuerza bruta), fallo al emitir la boleta, cobro sin conexión, carga general y usabilidad.

## 7. Criterios de salida (Go / No-Go)

- **GO:** 100% de P1 ejecutados y aprobados; 0 defectos críticos o bloqueantes abiertos; P2 con tasa de fallo de 10% o menos y alternativa operativa documentada.
- **NO-GO:** cualquier fallo abierto en P1, tasa de fallo en P2 mayor a 10%.

## 8. Mensaje ejecutivo para aprobación

> Priorizamos los 122 casos del Car Wash por riesgo: 30 son críticos y 52 altos, 48.5 de las 57.6 horas estimadas. Se concentran en cobro, sobreventa de cupos, trabajo sin conexión y seguridad de accesos. La salida a producción exige el 100% de los críticos aprobados.

