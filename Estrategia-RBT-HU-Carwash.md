# Estrategia Risk-Based Testing: Car Wash (reevaluación)

**Fecha:** 2026-12-17 · **Evaluado:** los 199 casos de la matriz de [Criterios-y-Casos-HU-Carwash.md](Criterios-y-Casos-HU-Carwash.md) · **Apoyo:** [HU-Carwash.md](HU-Carwash.md), [Auditoria-HU-Carwash-v32.md](Auditoria-HU-Carwash-v32.md), [Resultados.md](app/reporte/Resultados.md) · **Sustituye a** la evaluación del 2026-12-11 (122 casos)

## Veredicto

**La matriz tiene 205 casos (202 el 2026-12-17; se depuró a 199 y se sumaron 6 por los huecos de la reevaluación SBTM) y está lista para ejecutar, con reservas.** 114 casos pasaron en la corrida automatizada y siguen vigentes, pero esa corrida usó proveedores, reloj y base de datos simulados. Quedan 91 casos sin evidencia (14 críticos y 43 altos), que se estiman en 39.9 h. TC-107 y TC-052 cambiaron con la regla del QR del 2026-12-17, y TC-032, TC-044, TC-053, TC-054, TC-070 y TC-092 con la corrección de la reevaluación SBTM: todos deben reejecutarse. Las observaciones previas sobre TC-140, TC-128, TC-139 y TC-135 ya se corrigieron en la matriz (sección 4).

## 1. Contexto y restricciones

- **Sistema:** gestión de lavado de autos (app del cliente y tablets del personal), HU-01 a HU-08, con una implementación en `app/`.
- **Restricción de tiempo:** no se indicó. Las horas son una estimación de una pasada de ejecución: P1 0,75 h, P2 0,5 h, P3 0,25 h, P4 0,1 h. No incluyen automatización, preparación de entornos ni repruebas.
- **Calibración de P:** 5 = concurrencia, offline o proveedores externos; 4 = varias reglas o componentes, o estado nuevo; 3 = lógica de negocio acotada; 2 = validación o control estándar. La corrida del 2026-12-16 (122 de 143 casos aprobados, 0 fallidos) **no baja P**: usó proveedores de correo, SMS y push simulados, reloj controlado y base en memoria, y sus tiempos (p99 de 3,0 ms y 7,2 ms) no representan producción.
- **Puntajes:** juicio de QA sobre los documentos. Se conservaron los de la evaluación anterior, salvo TC-095 (6 → 12, la reactivación ahora emite clave temporal) y TC-107 (15 → 20, regla del QR cambiada el 2026-12-17).

## 2. Resumen de riesgo

| Prioridad | Casos | % de casos | Horas | % del esfuerzo | Sin evidencia | Horas pendientes |
|---|--:|--:|--:|--:|--:|--:|
| P1 | 43 | 21.0% | 32.25 | 34.4% | 14 | 10.5 |
| P2 | 90 | 43.9% | 45 | 48.0% | 43 | 21.5 |
| P3 | 62 | 30.2% | 15.5 | 16.5% | 30 | 7.5 |
| P4 | 10 | 4.9% | 1 | 1.1% | 4 | 0.4 |
| **Total** | **205** | **100%** | **93.75** | **100%** | **91** | **39.9** |

**Estado de ejecución:** 114 aprobados, 8 por reejecutar (TC-032, TC-044, TC-052, TC-053, TC-054, TC-070, TC-092 y TC-107), 20 no ejecutados (TC-123 a TC-143, sin TC-135 eliminado) y 63 nuevos (TC-144 a TC-209, sin TC-154, TC-156 y TC-183 fusionados).

### Por historia (ordenado por riesgo medio)

| HU | Casos | P1 | P2 | P3 | P4 | R medio | Horas | Sin evidencia |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| HU-06 | 21 | 5 | 12 | 4 | 0 | 14.2 | 10.75 | 10 |
| HU-04 | 11 | 3 | 4 | 3 | 1 | 13.5 | 5.1 | 4 |
| HU-02 | 39 | 12 | 11 | 15 | 1 | 12.6 | 18.35 | 13 |
| HU-03 | 18 | 2 | 11 | 5 | 0 | 11.9 | 8.25 | 9 |
| HU-05 | 25 | 5 | 10 | 7 | 3 | 11.8 | 10.8 | 12 |
| HU-08 | 39 | 5 | 20 | 14 | 0 | 11.8 | 17.25 | 19 |
| HU-01 | 36 | 7 | 17 | 10 | 2 | 11.7 | 16.45 | 17 |
| HU-07 | 16 | 4 | 5 | 4 | 3 | 11.6 | 6.8 | 7 |

## 3. Matriz de priorización RBT

| Orden | ID | HU | Caso | I | P | R | Nivel / Prioridad | Horas | Estado | Estrategia QA | Justificación |
|--:|---|---|---|--:|--:|--:|---|--:|---|---|---|
| 1 | TC-023 | HU-02 | Vender una sola vez el último cupo | 5 | 5 | 25 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Sobreventa por condición de carrera (RNF-01) |
| 2 | TC-026 | HU-02 | Asignar un lavador una sola vez ante concurrencia | 5 | 5 | 25 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Doble asignación por carrera (RNF-01) |
| 3 | TC-048 | HU-04 | Sincronizar estados guardados sin conexión | 5 | 5 | 25 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | RNF-02: cola offline, orden y persistencia |
| 4 | TC-062 | HU-05 | Sincronizar el ingreso guardado sin conexión | 5 | 5 | 25 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | RNF-02: pérdida de la evidencia de daños |
| 5 | TC-071 | HU-06 | Registrar un solo pago ante concurrencia | 5 | 5 | 25 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Doble cobro sin anulación posible |
| 6 | TC-180 | HU-06 | Numerar las boletas de forma correlativa sin repetir | 5 | 5 | 25 | Crítico (P1) | 0.75 | Nuevo | Exhaustiva y automatizada | Numeración tributaria con cajas concurrentes |
| 7 | TC-016 | HU-02 | Crear reserva y obtener QR | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Flujo que origina los ingresos; varias reglas combinadas |
| 8 | TC-029 | HU-02 | Invalidar el QR anterior al modificar | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Un QR antiguo válido permitiría doble atención |
| 9 | TC-042 | HU-04 | Bloquear el ingreso desde un dispositivo no reconocido | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Control de dispositivo sin mecanismo de registro definido |
| 10 | TC-050 | HU-05 | Registrar el ingreso con evidencia | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Inicio de toda atención; QR, fotos y placa |
| 11 | TC-069 | HU-06 | Registrar pago, emitir boleta y cerrar | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Registro del ingreso, boleta (tributario) y cierre |
| 12 | TC-077 | HU-07 | Calcular las comisiones por tipo de vehículo | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Pago de incentivos; porcentajes y redondeo |
| 13 | TC-079 | HU-07 | Cuadrar los totales por todas las vistas | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Cuadre de caja; agregaciones múltiples |
| 14 | TC-094 | HU-08 | Revocar la sesión al dar de baja | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Ex trabajador con sesión activa |
| 15 | TC-100 | HU-06 | Completar el flujo de la reserva al reporte | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Valida el negocio completo entre todos los módulos |
| 16 | TC-101 | HU-07 | Asignar la comisión al lavador tras una reasignación | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Pago de comisión a quien no lavó |
| 17 | TC-106 | HU-05 | Crear una sola atención ante doble Guardar sin conexión | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Atención duplicada desde la cola offline |
| 18 | TC-107 | HU-05 | Permitir el reescaneo tras un ingreso no guardado | 5 | 4 | 20 | Crítico (P1) | 0.75 | Reejecutar | Exhaustiva y automatizada | Estado del QR cambiado el 2026-12-17; la corrida previa ya no aplica |
| 19 | TC-114 | HU-02 | Impedir modificar o cancelar la reserva de otro cliente | 5 | 4 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Exhaustiva y automatizada |
| 20 | TC-123 | HU-01 | Bloquear la cuenta tras 3 intentos fallidos | 5 | 4 | 20 | Crítico (P1) | 0.75 | No ejecutado | Exhaustiva y automatizada | Fuerza bruta sobre cuentas; estado de bloqueo nuevo |
| 21 | TC-148 | HU-01 | Cerrar las sesiones abiertas al cambiar la contraseña | 5 | 4 | 20 | Crítico (P1) | 0.75 | Nuevo | Exhaustiva y automatizada | Sesiones robadas siguen vivas tras cambiar la clave |
| 22 | TC-159 | HU-02 | Conservar la reserva original y su QR si se rechaza la modificación | 5 | 4 | 20 | Crítico (P1) | 0.75 | Nuevo | Exhaustiva y automatizada | Se pierde la reserva original al rechazar la modificación |
| 23 | TC-184 | HU-06 | Mantener el pago si falla la emisión de la boleta | 5 | 4 | 20 | Crítico (P1) | 0.75 | Nuevo | Exhaustiva y automatizada | Pago registrado y falla del servicio de boleta |
| 24 | TC-187 | HU-07 | Respetar la hora de corte del reporte | 5 | 4 | 20 | Crítico (P1) | 0.75 | Nuevo | Exhaustiva y automatizada | Cuadre de caja con pagos durante la consulta |
| 25 | TC-054 | HU-05 | Crear una sola atención ante guardado simultáneo en dos tablets | 4 | 5 | 20 | Crítico (P1) | 0.75 | Reejecutar | Exhaustiva y automatizada | Carrera entre dos tablets |
| 26 | TC-096 | HU-08 | Reasignar la reserva a un lavador libre | 4 | 5 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Reasignación y notificación por dos canales |
| 27 | TC-097 | HU-08 | Cancelar la reserva sin lavador libre | 4 | 5 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Cancelación, QR y notificación por dos canales |
| 28 | TC-117 | HU-01 | Crear una sola cuenta ante registros simultáneos | 4 | 5 | 20 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Exhaustiva y automatizada |
| 29 | TC-133 | HU-04 | Descartar un cambio offline que genera conflicto | 4 | 5 | 20 | Crítico (P1) | 0.75 | No ejecutado | Exhaustiva y automatizada | Conflicto de sincronización offline con versiones |
| 30 | TC-192 | HU-08 | Revertir la baja completa si falla la reasignación | 4 | 5 | 20 | Crítico (P1) | 0.75 | Nuevo | Exhaustiva y automatizada | Baja y reasignación en una sola transacción |
| 31 | TC-204 | HU-01 | Permitir el inicio de sesión de un cliente desde un dispositivo no reconocido | 5 | 4 | 20 | Crítico (P1) | 0.75 | Nuevo | Exhaustiva y automatizada | Cliente bloqueado por error al extender el control de tablets |
| 32 | TC-010 | HU-01 | Crear una sola cuenta ante doble toque | 4 | 4 | 16 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Cuentas duplicadas; idempotencia nueva |
| 33 | TC-014 | HU-01 | Validar vigencia del enlace de recuperación | 4 | 4 | 16 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Toma de cuenta; reloj y servicio de correo externo |
| 34 | TC-024 | HU-02 | Impedir elegir un lavador ocupado | 4 | 4 | 16 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Doble asignación del lavador |
| 35 | TC-030 | HU-02 | Invalidar el QR al cancelar | 4 | 4 | 16 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | QR anulado aceptado y cupo mal liberado |
| 36 | TC-035 | HU-03 | Reflejar cada estado en la app del cliente | 4 | 4 | 16 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | RF-02: canal en tiempo real nuevo |
| 37 | TC-093 | HU-08 | Mantener 2 administradores ante bajas simultáneas | 4 | 4 | 16 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Carrera sobre el mínimo de administradores |
| 38 | TC-098 | HU-02 | Respetar el límite diario ante reservas simultáneas | 4 | 4 | 16 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Carrera sobre el límite diario (RNF-01) |
| 39 | TC-099 | HU-02 | Crear una sola reserva ante doble toque o reintento | 4 | 4 | 16 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Reservas duplicadas; idempotencia nueva |
| 40 | TC-115 | HU-02 | Rechazar modificación a franja llena o lavador ocupado | 4 | 4 | 16 | Crítico (P1) | 0.75 | Aprobado | Exhaustiva y automatizada | Exhaustiva y automatizada |
| 41 | TC-145 | HU-01 | Levantar el bloqueo al cambiar la contraseña con el enlace | 4 | 4 | 16 | Crítico (P1) | 0.75 | Nuevo | Exhaustiva y automatizada | Dos flujos de seguridad interactúan |
| 42 | TC-155 | HU-02 | Limitar la franja a los lavadores activos libres | 4 | 4 | 16 | Crítico (P1) | 0.75 | Nuevo | Exhaustiva y automatizada | Capacidad dependiente de lavadores activos |
| 43 | TC-165 | HU-03 | Mostrar cada cambio de estado en la app en 5 s o menos | 4 | 4 | 16 | Crítico (P1) | 0.75 | Nuevo | Exhaustiva y automatizada | SLA del tiempo real (RNF-03) |
| 44 | TC-001 | HU-01 | Registrar un cliente nuevo con DNI | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Puerta de entrada al servicio; formulario nuevo con varias validaciones |
| 45 | TC-008 | HU-01 | Rechazar documento ya registrado | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Identidad duplicada (PII); depende de índice único |
| 46 | TC-015 | HU-01 | Rechazar enlace ya utilizado | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Reutilizar el enlace permite tomar la cuenta |
| 47 | TC-033 | HU-02 | Impedir consultar reservas de otro cliente | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Exposición de datos de otro cliente (IDOR) |
| 48 | TC-040 | HU-03 | Impedir ver la atención de otro cliente | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Exposición de datos de otro cliente (IDOR) |
| 49 | TC-043 | HU-04 | Avanzar en la secuencia completa | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Sin avance no hay cobro ni comisión |
| 50 | TC-045 | HU-04 | Impedir modificar atención ajena | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Altera el avance de otro y su comisión |
| 51 | TC-053 | HU-05 | Rechazar QR reutilizado | 5 | 3 | 15 | Alto (P2) | 0.5 | Reejecutar | Completa por API/UI | Doble atención y doble comisión |
| 52 | TC-061 | HU-05 | Impedir alterar fotografías guardadas | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Evidencia ante reclamos; inmutabilidad |
| 53 | TC-063 | HU-06 | Calcular las 6 tarifas | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Importe cobrado en todas las ventas |
| 54 | TC-064 | HU-06 | Ignorar un monto alterado por el cliente | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Fraude por monto manipulado |
| 55 | TC-066 | HU-06 | Cobrar con monto exacto | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Cuadre de caja |
| 56 | TC-067 | HU-06 | Calcular el vuelto | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Vuelto errado es pérdida directa |
| 57 | TC-068 | HU-06 | Rechazar efectivo insuficiente | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Pérdida directa; regla aún [P] |
| 58 | TC-072 | HU-06 | Impedir anular o editar un pago | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Fraude en caja; inmutabilidad |
| 59 | TC-078 | HU-07 | Excluir atenciones no pagadas | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Comisiones pagadas sin ingreso |
| 60 | TC-085 | HU-08 | Denegar la gestión de usuarios a otros roles | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Escalamiento de privilegios |
| 61 | TC-087 | HU-08 | Bloquear funciones sin cambiar la clave temporal | 5 | 3 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Clave enviada por correo utilizable sin cambio |
| 62 | TC-126 | HU-01 | Anular los enlaces anteriores al pedir uno nuevo | 5 | 3 | 15 | Alto (P2) | 0.5 | No ejecutado | Completa por API/UI | Un enlace viejo activo permite tomar la cuenta |
| 63 | TC-138 | HU-06 | Rechazar el cobro sin conexión y cobrar al volver la red | 5 | 3 | 15 | Alto (P2) | 0.5 | No ejecutado | Completa por API/UI | Efectivo recibido sin registro de pago |
| 64 | TC-143 | HU-08 | Revocar una tablet reconocida | 5 | 3 | 15 | Alto (P2) | 0.5 | No ejecutado | Completa por API/UI | Tablet revocada que sigue operando |
| 65 | TC-147 | HU-01 | Mantener el bloqueo aunque la clave sea correcta | 5 | 3 | 15 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Control de acceso que no debe cederse con la clave correcta |
| 66 | TC-157 | HU-02 | Rechazar un QR alterado | 5 | 3 | 15 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | QR falsificado permite ingresar sin reserva |
| 67 | TC-186 | HU-07 | Mostrar la cantidad de atenciones pagadas por lavador | 5 | 3 | 15 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Pago de incentivos por lavador |
| 68 | TC-189 | HU-08 | Bloquear al trabajador tras 3 intentos fallidos | 5 | 3 | 15 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Fuerza bruta sobre cuentas del personal |
| 69 | TC-197 | HU-08 | Registrar una tablet reconocida | 5 | 3 | 15 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Control de dispositivo con registro de tablets |
| 70 | TC-199 | HU-08 | Crear los 2 primeros administradores y la primera tablet en la carga inicial | 5 | 3 | 15 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Sin administradores iniciales no se opera |
| 71 | TC-036 | HU-03 | Entregar push dentro del SLA | 3 | 5 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Hay alternativa (consultar la app); proveedor push externo |
| 72 | TC-038 | HU-03 | Enviar SMS si falla el proveedor de push | 3 | 5 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Manejo de fallo entre dos proveedores externos |
| 73 | TC-105 | HU-03 | Enviar SMS si el push no responde | 3 | 5 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | El cliente no se entera; manejo de espera |
| 74 | TC-120 | HU-03 | No duplicar el aviso si el push responde tarde | 3 | 5 | 15 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Completa por API/UI |
| 75 | TC-205 | HU-08 | Bloquear el ingreso de recepcionista, cajero y administrador desde una tablet no reconocida | 5 | 3 | 15 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Control de dispositivo aplicado solo al lavador |
| 76 | TC-009 | HU-01 | Rechazar correo ya registrado en otro documento | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | El correo es el canal de recuperación de la cuenta |
| 77 | TC-013 | HU-01 | Responder igual con correo registrado y no registrado | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Enumeración de cuentas (PII) |
| 78 | TC-019 | HU-02 | Aceptar la tercera reserva de una franja | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Pérdida de venta si se bloquea el tercer cupo |
| 79 | TC-020 | HU-02 | Rechazar la cuarta reserva de una franja | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Sobreventa de la franja |
| 80 | TC-028 | HU-02 | Rechazar modificación y cancelación tardías | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Cambios tardíos dejan cupos sin vender |
| 81 | TC-032 | HU-05 | Impedir el escaneo sin conexión | 4 | 3 | 12 | Alto (P2) | 0.5 | Reejecutar | Completa por API/UI | Atención iniciada sin validar el QR; bloqueo simple |
| 82 | TC-044 | HU-04 | Rechazar saltos, retrocesos y cierre manual | 4 | 3 | 12 | Alto (P2) | 0.5 | Reejecutar | Completa por API/UI | Máquina de estados; un cierre manual evita el cobro |
| 83 | TC-051 | HU-05 | Aceptar escaneo en los bordes de la ventana | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Rechazar clientes puntuales; frontera horaria |
| 84 | TC-070 | HU-06 | Rechazar cobro antes de terminar el lavado | 4 | 3 | 12 | Alto (P2) | 0.5 | Reejecutar | Completa por API/UI | Cobro de servicio no terminado |
| 85 | TC-074 | HU-07 | Consultar un solo día | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Corte diario sensible a zona horaria |
| 86 | TC-081 | HU-08 | Registrar un lavador | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Sin cuenta el trabajador no opera; correo externo |
| 87 | TC-089 | HU-08 | Restablecer clave por el administrador | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Única vía de recuperación del trabajador |
| 88 | TC-092 | HU-08 | Impedir quedar con menos de 2 administradores | 4 | 3 | 12 | Alto (P2) | 0.5 | Reejecutar | Completa por API/UI | Quedar sin administración |
| 89 | TC-095 | HU-08 | Reactivar un usuario inactivo | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Reactivar con la clave anterior vigente permite acceso no autorizado |
| 90 | TC-108 | HU-08 | Bloquear la baja solo con autos pendientes | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Atención y comisión sin responsable; regla por estado |
| 91 | TC-118 | HU-02 | No ofrecer un lavador inactivo | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Completa por API/UI |
| 92 | TC-119 | HU-01 | Rechazar contraseña fuera de política al recuperar | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Completa por API/UI |
| 93 | TC-121 | HU-08 | Reasignar y cancelar varias reservas en una sola baja | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Completa por API/UI |
| 94 | TC-122 | HU-08 | Conservar el QR de una reserva reasignada | 4 | 3 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Completa por API/UI |
| 95 | TC-136 | HU-05 | Impedir alterar las notas guardadas | 4 | 3 | 12 | Alto (P2) | 0.5 | No ejecutado | Completa por API/UI | Evidencia de daños alterable ante reclamos |
| 96 | TC-137 | HU-06 | Reimprimir la boleta sin anular el pago | 4 | 3 | 12 | Alto (P2) | 0.5 | No ejecutado | Completa por API/UI | Comprobante tributario sin respaldo |
| 97 | TC-141 | HU-08 | Vencer la clave temporal a las 48 horas | 4 | 3 | 12 | Alto (P2) | 0.5 | No ejecutado | Completa por API/UI | Clave temporal que no vence |
| 98 | TC-151 | HU-01 | Rechazar como cliente el documento de un trabajador activo o inactivo | 4 | 3 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Identidad compartida entre clientes y trabajadores |
| 99 | TC-174 | HU-05 | Buscar la reserva por el documento del cliente | 4 | 3 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Acceso alterno a la recepción sin QR |
| 100 | TC-176 | HU-05 | Rechazar el reescaneo fuera de la ventana tras un ingreso no guardado | 4 | 3 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Reingreso fuera de ventana tras un guardado fallido |
| 101 | TC-177 | HU-05 | Rechazar un ingreso sin reserva de la aplicación | 4 | 3 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Atención sin reserva de la aplicación |
| 102 | TC-179 | HU-06 | Emitir la boleta con todos sus datos | 4 | 3 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Contenido legal de la boleta |
| 103 | TC-182 | HU-06 | Registrar la incidencia por caída superior a 5 minutos sin autorizar la entrega | 4 | 3 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Salida del auto sin pago durante una caída |
| 104 | TC-185 | HU-07 | Agrupar los pagos por día en hora de Perú | 4 | 3 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Corte diario sensible a la zona horaria |
| 105 | TC-190 | HU-08 | Desbloquear al trabajador restableciendo su clave | 4 | 3 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Trabajador bloqueado sin vía de recuperación |
| 106 | TC-191 | HU-08 | Rechazar como trabajador el documento de un cliente | 4 | 3 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Identidad compartida entre clientes y trabajadores |
| 107 | TC-193 | HU-08 | Corregir la atención a un estado anterior con registro y aviso | 4 | 3 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Corrección con registro y aviso |
| 108 | TC-031 | HU-02 | Marcar inasistencia después de 10 minutos | 3 | 4 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Proceso programado dependiente del reloj |
| 109 | TC-037 | HU-03 | Enviar SMS si el push no está permitido | 3 | 4 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | El cliente no se entera; integración SMS externa |
| 110 | TC-058 | HU-05 | Aceptar los máximos de fotos y nota | 3 | 4 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Subida de 30 MB en red de pista |
| 111 | TC-104 | HU-03 | No enviar SMS si el push se entrega | 3 | 4 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | SMS duplicado o push ausente; proveedor externo |
| 112 | TC-116 | HU-02 | Rechazar mover una reserva a una fecha con el límite diario | 3 | 4 | 12 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Completa por API/UI |
| 113 | TC-132 | HU-03 | Reintentar el SMS hasta 2 veces si el proveedor falla | 3 | 4 | 12 | Alto (P2) | 0.5 | No ejecutado | Completa por API/UI | Reintentos con proveedor externo |
| 114 | TC-144 | HU-01 | Levantar el bloqueo pasada 1 hora | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Medición en segundos con reloj controlado |
| 115 | TC-149 | HU-01 | Reintentar el correo de recuperación si el servicio falla | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Correo caído sin reintento; proveedor externo |
| 116 | TC-150 | HU-01 | Mostrar el error y no duplicar la cuenta si el servicio no responde | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Falla del servicio con riesgo de cuenta duplicada |
| 117 | TC-153 | HU-01 | Cumplir p95 menor o igual a 2 s en registro e inicio de sesión | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | SLA medido en un entorno de carga |
| 118 | TC-161 | HU-02 | Revertir "No asistió" y permitir escanear 10 minutos | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Función administrativa nueva con ventana propia |
| 119 | TC-164 | HU-02 | Cumplir p95 menor o igual a 3 s al crear y modificar reservas | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | SLA medido en un entorno de carga |
| 120 | TC-166 | HU-03 | Resincronizar el estado al reconectar la app | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Resincronización de la app tras caída de red |
| 121 | TC-167 | HU-03 | Dejar el aviso en AVISO_NO_ENTREGADO si fallan los 3 envíos de SMS | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Cliente sin aviso tras agotar los reintentos |
| 122 | TC-171 | HU-03 | Medir el SLA del push solo con la tablet sincronizada | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Medición del SLA con tablet que sincroniza tarde |
| 123 | TC-173 | HU-04 | Mostrar la atención al lavador cuando recepción confirma el ingreso | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Refresco automático de la lista del lavador |
| 124 | TC-194 | HU-08 | Notificar de nuevo al volver a "Listo para recoger" tras una corrección | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Reinicio del aviso tras una corrección |
| 125 | TC-206 | HU-05 | Elegir la reserva correcta cuando el cliente tiene dos a la misma hora | 4 | 3 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Atención creada en la reserva equivocada |
| 126 | TC-207 | HU-01 | Devolver la respuesta original si el registro se procesó y la respuesta se perdió | 3 | 4 | 12 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Cuenta creada con respuesta perdida y reintento rechazado |
| 127 | TC-011 | HU-01 | Iniciar sesión con credenciales correctas | 5 | 2 | 10 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Sin login no hay reservas; flujo estándar |
| 128 | TC-012 | HU-01 | Rechazar contraseña incorrecta | 5 | 2 | 10 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Acceso no autorizado a datos personales |
| 129 | TC-034 | HU-02 | Exigir sesión para reservar | 5 | 2 | 10 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Reserva anónima; control estándar |
| 130 | TC-065 | HU-06 | Denegar caja a roles no autorizados | 5 | 2 | 10 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Cobro por rol no autorizado |
| 131 | TC-073 | HU-07 | Denegar el reporte a otros roles | 5 | 2 | 10 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Exposición financiera; control estándar |
| 132 | TC-102 | HU-01 | No exponer contraseñas en texto plano | 5 | 2 | 10 | Alto (P2) | 0.5 | Aprobado | Completa por API/UI | Exposición de credenciales (RNF-04) |
| 133 | TC-198 | HU-08 | Denegar el registro de tablets a otros roles | 5 | 2 | 10 | Alto (P2) | 0.5 | Nuevo | Completa por API/UI | Control por rol estándar |
| 134 | TC-018 | HU-02 | Ofrecer solo franjas dentro del horario | 3 | 3 | 9 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Reservas fuera de horario; manejo de hora Perú |
| 135 | TC-021 | HU-02 | Rechazar la tercera reserva diaria del cliente | 3 | 3 | 9 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Acaparamiento de cupos; conteo por día |
| 136 | TC-022 | HU-02 | Permitir dos reservas en la misma hora | 3 | 3 | 9 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Caso permitido que una validación estricta puede bloquear |
| 137 | TC-027 | HU-02 | Modificar justo 2 horas antes | 3 | 3 | 9 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Frontera horaria exacta |
| 138 | TC-047 | HU-04 | Aplicar una vez el doble toque en Guardar | 3 | 3 | 9 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Registro duplicado de estado |
| 139 | TC-052 | HU-05 | Rechazar escaneo fuera de la ventana | 3 | 3 | 9 | Medio (P3) | 0.25 | Reejecutar | Ejecución simple | Atenciones fuera de ventana |
| 140 | TC-060 | HU-05 | Rechazar formato o peso no permitido | 3 | 3 | 9 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Validación de tipo y peso de archivo |
| 141 | TC-080 | HU-07 | Generar el reporte dentro del SLA | 3 | 3 | 9 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Demora tolerable; volumen sin definir |
| 142 | TC-103 | HU-02 | Cancelar justo 2 horas antes | 3 | 3 | 9 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Frontera horaria exacta |
| 143 | TC-124 | HU-01 | Reiniciar el contador de intentos con un inicio exitoso | 3 | 3 | 9 | Medio (P3) | 0.25 | No ejecutado | Ejecución simple | Un contador mal reiniciado bloquea a clientes legítimos |
| 144 | TC-125 | HU-01 | Limitar a 3 solicitudes de recuperación cada 24 horas | 3 | 3 | 9 | Medio (P3) | 0.25 | No ejecutado | Ejecución simple | Correo masivo a un cliente; ventana de 24 h |
| 145 | TC-128 | HU-02 | Exigir 3 horas de anticipación para reservar | 3 | 3 | 9 | Medio (P3) | 0.25 | No ejecutado | Ejecución simple | Reserva sin tiempo de preparación; frontera horaria |
| 146 | TC-129 | HU-02 | Ofrecer otra franja si no hay lavador libre | 3 | 3 | 9 | Medio (P3) | 0.25 | No ejecutado | Ejecución simple | Se debe ofrecer otra franja cuando no hay lavador |
| 147 | TC-140 | HU-07 | Redondear la comisión a 2 decimales (mitad hacia arriba) | 3 | 3 | 9 | Medio (P3) | 0.25 | No ejecutado | Ejecución simple | Redondeo de la comisión pagada al personal; ahora probado con precios sintéticos |
| 148 | TC-142 | HU-08 | Reenviar los accesos si falla el correo | 3 | 3 | 9 | Medio (P3) | 0.25 | No ejecutado | Ejecución simple | El trabajador no recibe sus accesos |
| 149 | TC-146 | HU-01 | Enviar un correo de aviso al bloquearse la cuenta | 3 | 3 | 9 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | El dueño no se entera del bloqueo |
| 150 | TC-158 | HU-02 | Identificar cada QR con su reserva | 3 | 3 | 9 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Confusión entre dos QR del mismo cliente |
| 151 | TC-160 | HU-02 | Excluir las reservas canceladas del máximo diario | 3 | 3 | 9 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Cupo diario mal contado |
| 152 | TC-168 | HU-03 | Marcar en caja "⚠ Cliente sin notificar" | 3 | 3 | 9 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | El cajero no ve que el cliente no fue avisado |
| 153 | TC-175 | HU-05 | Aplicar la ventana del QR a la búsqueda manual | 3 | 3 | 9 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Fronteras de la búsqueda manual |
| 154 | TC-200 | HU-08 | Crear un solo usuario ante doble toque en "Registrar" | 3 | 3 | 9 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Usuarios duplicados por doble toque |
| 155 | TC-209 | HU-02 | Rechazar la reversión de "No asistió" hecha por un rol distinto del administrador | 3 | 3 | 9 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Reversión permitida a roles sin permiso |
| 156 | TC-006 | HU-01 | Rechazar contraseña sin letra, número o carácter especial | 4 | 2 | 8 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Claves débiles sin segundo factor |
| 157 | TC-041 | HU-04 | Mostrar solo las atenciones asignadas | 4 | 2 | 8 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Lavar el auto equivocado; consulta filtrada |
| 158 | TC-049 | HU-05 | Denegar recepción a cajero y lavador | 4 | 2 | 8 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Control por rol estándar |
| 159 | TC-082 | HU-08 | Rechazar alta con cero o dos roles | 4 | 2 | 8 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Privilegios mal asignados |
| 160 | TC-084 | HU-08 | Rechazar trabajador duplicado | 4 | 2 | 8 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Identidad duplicada |
| 161 | TC-086 | HU-08 | Cambiar la clave temporal en el primer ingreso | 4 | 2 | 8 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Bloquea al trabajador nuevo |
| 162 | TC-090 | HU-08 | Impedir autorrecuperación a trabajadores | 4 | 2 | 8 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Vía de recuperación no permitida |
| 163 | TC-111 | HU-06 | Calcular el vuelto en el borde superior | 4 | 2 | 8 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Vuelto errado en la frontera |
| 164 | TC-162 | HU-02 | Impedir revertir una atención "Cerrado" | 4 | 2 | 8 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Atención cerrada y pagada debe ser inmutable |
| 165 | TC-163 | HU-02 | Denegar la reversión de "No asistió" a otros roles | 4 | 2 | 8 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Control por rol estándar |
| 166 | TC-172 | HU-04 | Rechazar el cambio de una atención "Cerrado" o "No asistió" | 4 | 2 | 8 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Estados finales inmutables |
| 167 | TC-195 | HU-08 | Rechazar la corrección de una atención "Cerrado" o hacia un estado posterior | 4 | 2 | 8 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Reglas de corrección acotadas |
| 168 | TC-196 | HU-08 | Denegar la corrección a otros roles y exigir motivo | 4 | 2 | 8 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Control por rol y motivo obligatorio |
| 169 | TC-201 | HU-08 | Generar la clave temporal de 8 caracteres alfanuméricos | 4 | 2 | 8 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Claves temporales predecibles |
| 170 | TC-202 | HU-08 | Mantener el bloqueo del trabajador pasada 1 hora | 4 | 2 | 8 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Bloqueo del personal que no debe vencer |
| 171 | TC-039 | HU-03 | No duplicar el aviso ante reprocesos | 2 | 4 | 8 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Molestia y costo de SMS; reintentos |
| 172 | TC-002 | HU-01 | Aceptar CE en sus longitudes límite | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Solo afecta a clientes con CE; validación de longitud |
| 173 | TC-003 | HU-01 | Rechazar documentos fuera de longitud | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Datos de identidad erróneos; validación simple |
| 174 | TC-004 | HU-01 | Aceptar contraseña de 6 y de 8 caracteres | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Bloquea el alta si falla; validación simple |
| 175 | TC-005 | HU-01 | Rechazar contraseña de 5 y de 9 caracteres | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Política de clave; validación simple |
| 176 | TC-007 | HU-01 | Rechazar celular o correo con formato inválido | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Un celular errado anula el respaldo por SMS |
| 177 | TC-025 | HU-02 | Exigir la selección de lavador | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Campo obligatorio |
| 178 | TC-055 | HU-05 | Exigir la placa | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Campo obligatorio |
| 179 | TC-057 | HU-05 | Aceptar ingreso sin fotos ni nota | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Caso frecuente; lógica simple |
| 180 | TC-083 | HU-08 | Rechazar documento o correo inválidos | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Validación simple |
| 181 | TC-088 | HU-08 | Rechazar clave nueva fuera de la política | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Política de clave |
| 182 | TC-091 | HU-08 | Permitir baja con 3 administradores | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Operación administrativa simple |
| 183 | TC-109 | HU-05 | Permitir recepción y caja al administrador | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Control por rol |
| 184 | TC-110 | HU-02 | Consultar las reservas propias | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Consulta simple filtrada |
| 185 | TC-112 | HU-08 | Aceptar clave de trabajador de 6 y de 8 caracteres | 3 | 2 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Política de clave |
| 186 | TC-178 | HU-06 | Ubicar la atención a cobrar por placa y hora de reserva | 3 | 2 | 6 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Búsqueda simple |
| 187 | TC-181 | HU-06 | Cancelar el diálogo de pago sin registrar el cobro | 3 | 2 | 6 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Cancelar un diálogo irreversible |
| 188 | TC-203 | HU-07 | Rechazar fechas futuras en el reporte | 3 | 2 | 6 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Validación de fechas futuras |
| 189 | TC-113 | HU-01 | Aceptar el enlace a los 15 minutos exactos | 2 | 3 | 6 | Medio (P3) | 0.25 | Aprobado | Ejecución simple | Frontera de tiempo con poco impacto |
| 190 | TC-130 | HU-02 | Mostrar "No asistió" al cliente | 2 | 3 | 6 | Medio (P3) | 0.25 | No ejecutado | Ejecución simple | El cliente no entiende por qué perdió el cupo |
| 191 | TC-131 | HU-03 | Mostrar la última hora de actualización sin conexión | 2 | 3 | 6 | Medio (P3) | 0.25 | No ejecutado | Ejecución simple | Estado viejo sin aviso de antigüedad |
| 192 | TC-169 | HU-03 | Quitar la marca al cobrar | 2 | 3 | 6 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Marca residual en caja |
| 193 | TC-170 | HU-03 | Quitar la marca cuando el cajero confirma que avisó al cliente | 2 | 3 | 6 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Marca residual en caja |
| 194 | TC-188 | HU-07 | Deshabilitar "Generar" y mostrar "Reintente" si no hay respuesta en 15 s | 2 | 3 | 6 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Experiencia ante un reporte sin respuesta |
| 195 | TC-208 | HU-06 | Emitir la boleta con documento Carnet de Extranjería | 3 | 2 | 6 | Medio (P3) | 0.25 | Nuevo | Ejecución simple | Documento CE truncado en la boleta |
| 196 | TC-017 | HU-02 | Rechazar tipo de vehículo no permitido | 2 | 2 | 4 | Bajo (P4) | 0.1 | Aprobado | Smoke o diferir | Solo posible por API; enumeración cerrada |
| 197 | TC-046 | HU-04 | No persistir un estado sin Guardar | 2 | 2 | 4 | Bajo (P4) | 0.1 | Aprobado | Smoke o diferir | Comportamiento de interfaz |
| 198 | TC-056 | HU-05 | Validar longitud y formato de la placa | 2 | 2 | 4 | Bajo (P4) | 0.1 | Aprobado | Smoke o diferir | Formato de placa |
| 199 | TC-059 | HU-05 | Rechazar cantidad o nota excedida | 2 | 2 | 4 | Bajo (P4) | 0.1 | Aprobado | Smoke o diferir | Validación de límites |
| 200 | TC-075 | HU-07 | Rechazar inicio mayor que fin | 2 | 2 | 4 | Bajo (P4) | 0.1 | Aprobado | Smoke o diferir | Validación simple |
| 201 | TC-076 | HU-07 | Mostrar un rango sin ventas | 2 | 2 | 4 | Bajo (P4) | 0.1 | Aprobado | Smoke o diferir | Reporte vacío |
| 202 | TC-127 | HU-01 | Validar longitud máxima de nombre, apellidos y correo | 2 | 2 | 4 | Bajo (P4) | 0.1 | No ejecutado | Smoke o diferir | Validación de longitud |
| 203 | TC-134 | HU-05 | Rechazar placa con formato inválido y pasar a mayúsculas | 2 | 2 | 4 | Bajo (P4) | 0.1 | No ejecutado | Smoke o diferir | Formato de placa |
| 204 | TC-139 | HU-07 | Validar el rango máximo de 31 días | 2 | 2 | 4 | Bajo (P4) | 0.1 | No ejecutado | Smoke o diferir | Validación de rango |
| 205 | TC-152 | HU-01 | Mostrar junto al campo los requisitos de la contraseña y los cumplidos | 2 | 2 | 4 | Bajo (P4) | 0.1 | Nuevo | Smoke o diferir | Ayuda visual del formulario |

## 4. Observaciones sobre los casos

**Corregidas en la matriz el 2026-12-17** (detalle en la sección E de [Criterios-y-Casos-HU-Carwash.md](Criterios-y-Casos-HU-Carwash.md)):

| Caso | Corrección |
|---|---|
| TC-140 | Usa precios sintéticos con redondeo mitad hacia arriba; antes no podía detectar el defecto porque las 6 tarifas dan comisiones exactas. |
| TC-128 | Pasos y datos limitados a la franja de las 15:00 con el reloj en 12:00 y 12:01. |
| TC-139 | Solo el rango de 31 días; las fechas futuras pasaron al nuevo TC-203. |
| TC-135 | Eliminado: TC-052 verifica ahora el mensaje y que el QR no se consume. TC-052 pasa a "Reejecutar". Ahorra 0,25 h. |
| TC-204 a TC-209 | Nuevos el 2026-12-17: cubren los huecos G-10 a G-15 de la reevaluación SBTM (cliente desde dispositivo no reconocido, tablets de otros roles, 2 reservas a la misma hora, respuesta perdida, boleta con CE y reversión por rol sin permiso). Suman 2.75 h. |
| TC-154, TC-156, TC-183 | Eliminados el 2026-12-17 tras la reevaluación SBTM: TC-125, TC-020 y TC-138 absorben sus pasos. Ahorran 1,25 h. |
| TC-032, TC-044, TC-053, TC-054, TC-070, TC-092 | Corregidos contra la HU vigente; pasan a "Reejecutar". TC-129 se reescribió para verificar que se ofrece otra franja. |

**Siguen vigentes:**

| Caso | Observación | Acción sugerida |
|---|---|---|
| TC-107 | La corrida previa lo marcó "Aprobado" con la regla anterior (QR consumido). Con la regla del 2026-12-17 no hay evidencia. | Reejecutarlo; el propio caso anticipa que fallará hasta corregir el QR. |
| TC-153, 164, 165, 036, 080 | Los SLA (p95 y p99) solo se pueden validar en un entorno de carga; en local con proveedores simulados dan milisegundos. | Se aceptan medidos con proveedores simulados para el GO (ver sección 6); medirlos en producción tras la salida. |
| app/tests/pendientes.test.js | Aún lista TC-135, TC-154, TC-156 y TC-183, y los textos anteriores de TC-125, TC-128, TC-138, TC-139 y TC-140. | Actualizar el listado y regenerar Resultados.md. |

## 5. Distribución del esfuerzo y riesgo residual

- **P1 + P2:** 77.25 h de 93.75 h (82.4%). Supera la guía de 65 a 80% porque el sistema concentra dinero, datos personales, seguridad de acceso y operación offline.
- **Pendiente de ejecutar:** 39.9 h, de las que 32 h (80.2%) son P1 y P2.
- **Orden de ejecución:** (1) los 6 casos con riesgo 25 (TC-023, TC-026, TC-048, TC-062, TC-071, TC-180); (2) el resto de los 14 P1 sin evidencia; (3) P2 sin evidencia; (4) reejecución de los P1 ya aprobados contra el entorno real; (5) P3 y P4.
- **Si hay que recortar:** primero P4 (10 casos, 1 h), luego P3 (62 casos, 15.5 h) reemplazado por una sesión exploratoria de 30 min por HU (ver [Exploratorio-SBTM-HU-Carwash.md](Exploratorio-SBTM-HU-Carwash.md)). P1 no se recorta.
- **Riesgo residual al diferir P3 y P4:** defectos en validaciones de formulario, mensajes, marcas de interfaz y flujos administrativos simples.
- **Sin cobertura en esta matriz funcional:** carga general más allá de los SLA, usabilidad y responsive de la interfaz rediseñada el 2026-12-13, compatibilidad de dispositivos y seguridad avanzada (inyección, sesiones, cabeceras).

## 6. Criterios de salida (Go / No-Go)

- **GO:** 100% de los 43 casos P1 ejecutados y aprobados, con los 14 que hoy no tienen evidencia incluidos; 0 defectos críticos o bloqueantes abiertos; P2 con tasa de fallo de 10% o menos; los SLA (TC-036, 080, 153, 164, 165 y 171) se aceptan medidos con proveedores simulados, siempre que cumplan el umbral de cada caso.
- **NO-GO:** cualquier fallo abierto en P1, tasa de fallo en P2 mayor a 10%, o casos "Reejecutar" (TC-032, TC-044, TC-052, TC-053, TC-054, TC-070, TC-092 y TC-107) sin reejecutar.
- **Riesgo aceptado (2026-12-17):** los SLA medidos con proveedores simulados dan milisegundos y no representan producción. Se acepta ese riesgo para el GO; se recomienda medirlos en producción durante el primer periodo de uso.

## 7. Mensaje ejecutivo para aprobación

> Reevaluamos por riesgo los 205 casos del Car Wash: 43 son críticos y 90 altos, 77.25 de las 93.75 horas estimadas. De ellos, 91 casos aún no tienen evidencia de ejecución (39.9 h), entre ellos 14 críticos de seguridad de acceso, cobro y boletas, trabajo sin conexión y transacciones de baja. La corrida automatizada del 2026-12-16 aprobó 120 casos sin fallos, pero con proveedores simulados, así que no reduce el riesgo. Pedimos aprobar este alcance. La salida a producción exige el 100% de los críticos aprobados; los SLA se aceptan medidos con proveedores simulados, con el riesgo indicado en la sección 6.
