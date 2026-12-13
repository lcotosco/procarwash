# Evaluación exploratoria SBTM: matriz de casos funcionales Car Wash

**Fecha:** 2026-12-12 · **Evaluado:** sección 3 de [Criterios-y-Casos-HU-Carwash.md](Criterios-y-Casos-HU-Carwash.md) (TC-001 a TC-113) · **Apoyo:** [HU-Carwash.md](HU-Carwash.md), [Auditoria-HU-Carwash-v22.md](Auditoria-HU-Carwash-v22.md), [Estrategia-RBT-HU-Carwash.md](Estrategia-RBT-HU-Carwash.md)

> **Alcance:** es una revisión de los documentos. No se ejecutó ningún caso ni se probó el sistema. "Apto" significa que no se encontró un defecto en la redacción del caso, no que la funcionalidad funcione.

> **Actualización 2026-12-12:** las 21 correcciones ya están aplicadas en la matriz, el CSV y la estrategia RBT. El veredicto y la tabla de abajo describen la matriz **antes** de corregir. Reglas confirmadas: el QR se consume al escanearlo y, si ya no sirve, no se realiza la atención; la baja se bloquea con autos "En espera", "En lavado" o "En secado", no en "Listo para recoger".
> Los huecos G-01 a G-09 ya tienen caso: la matriz pasó a 122 casos (TC-114 a TC-122). Las propuestas [P] de la matriz se aprobaron el 2026-12-12; las marcas [P] de abajo son históricas.

## Veredicto

| Resultado | Casos |
|---|--:|
| Apto | 92 |
| Ajustar, severidad alta (puede dar un veredicto falso) | 5 |
| Ajustar, severidad media (cobertura u oráculo incompleto) | 9 |
| Ajustar, severidad baja (redacción o redundancia) | 7 |
| **Total** | **113** |

La matriz es una buena base, pero corrija los 5 casos de severidad alta antes de ejecutar y agregue los huecos G-01 a G-04.

### Casos aptos

| HU | IDs |
|---|---|
| HU-01 | 001–004, 006–013, 015, 102 |
| HU-02 | 016, 017, 019, 021–028, 033, 034, 098, 099, 110 |
| HU-03 | 036–040, 104 |
| HU-04 | 042, 043, 045–048 |
| HU-05 | 049–058, 060–062, 106, 109 |
| HU-06 | 063, 065–072, 100, 111 |
| HU-07 | 073–078, 080, 101 |
| HU-08 | 081, 082, 084, 086–094, 096, 097, 108, 112 |

### Casos a ajustar

| Caso | Sev. | Problema | Corrección propuesta |
|---|---|---|---|
| TC-064 | Alta | Envía `total=1.00` y `recibido=1.00`. El 422 sale igual por efectivo insuficiente, así que no prueba que el servidor ignore el monto alterado. | `total=1.00`, `recibido=40.00`: debe rechazar, o cobrar 40.00 con vuelto 0.00. Nunca registrar 1.00. |
| TC-030 | Alta | Espera que "el cupo se libera" y ningún paso lo verifica. | Tras cancelar, consultar la franja y reservarla con otro cliente. |
| TC-031 | Alta | A las 10:11 la franja de las 10:00 ya pasó, así que "no se vuelve a ofrecer" se cumple siempre. | Definir el oráculo observable (p. ej., POST por API a esa franja y lavador, y su código de rechazo). Verificar también si cuenta para el límite diario. |
| TC-095 | Alta | Espera que vuelva a acceder sin decir con qué clave. La auditoría propone clave temporal al reactivar **[P]** y la matriz lista ese punto como pendiente. | Decidir la regla, indicar la clave usada y marcar **[P]**. |
| TC-113 | Alta | El límite exacto de 15:00 incluye "abrir" y "guardar": con reloj corriendo, el guardado cae después. Puede fallar sin defecto. | Fijar qué instante cuenta (abrir o guardar) y congelar el reloj en él. |
| TC-014 | Media | Usa minutos y segundos (14:59) y el supuesto 2 dice precisión de minutos. No comprueba que la clave anterior deje de servir. | Aclarar la precisión y agregar login con la clave antigua y la nueva. |
| TC-018 | Media | No verifica 10:00, 11:00 ni 16:00, que son franjas válidas. Tampoco 14:00. | Comparar la lista completa: 09, 10, 11, 12, 15, 16, 17. |
| TC-020 | Media | No indica lavador ni cuántos hay activos. La respuesta puede ser `WASHER_REQUIRED` o `WASHER_NOT_AVAILABLE` en vez de `SLOT_FULL`. | Precondición con un cuarto lavador activo libre y enviarlo en la petición. |
| TC-029 | Media | Verifica que Q1 se rechaza, pero no que Q2 funcione. | Escanear Q2 a las 16:00 y esperar ingreso aceptado. |
| TC-032 | Media | Trazado a HU-02 / AC-07, que es "Inasistencia". La regla probada es HU-05 / AC-07. | Cambiar la trazabilidad. |
| TC-035 | Media | "Sin recargar" no tiene tiempo máximo. | Fijar el plazo (p. ej., ≤ 5 s **[P]**, según RNF-03). |
| TC-041 | Media | "SUV" y "Completo" aparecen en el resultado pero no en las precondiciones. | Declarar los datos de ambas atenciones. |
| TC-085 | Media | Solo invoca la API de alta. | Invocar también baja, reactivación y restablecimiento de clave con cada rol. |
| TC-105 | Media | "Tras 30 s" no tiene límite superior. | Definir ventana (p. ej., entre 30 y 35 s **[P]**). |
| TC-005, TC-059, TC-083 | Baja | Varios datos en un caso sin veredicto por iteración, a diferencia de TC-003. | Numerar iteraciones. |
| TC-044 | Baja | No prueba "En lavado → Listo para recoger" ni salidas desde "Cerrado" o "No asistió". | Agregar esas transiciones. |
| TC-079 | Baja | "Muestra hora de corte" no dice qué valor ni formato. | Fijar valor esperado con el reloj controlado. |
| TC-103 | Baja | Espera "QR inválido" sin escanearlo. | Agregar el escaneo o quitar la afirmación. |
| TC-107 | Baja | El QR usado repite TC-053 y el cancelado se solapa con TC-030. | Fusionar, o agregar el QR reemplazado por modificación. |

## Huecos de cobertura

| ID | Prioridad | Falta probar | Por qué importa |
|---|---|---|---|
| G-01 | Cubierto | Modificar o cancelar la reserva **de otro cliente** | TC-114. |
| G-02 | Cubierto | Baja de un lavador con atención "En espera" o "Listo para recoger" sin pagar | TC-108 bloquea en "En espera", "En lavado" y "En secado", y permite la baja en "Listo para recoger". |
| G-03 | Cubierto | Ingreso abandonado después de escanear | TC-107: el QR queda consumido y no se realiza la atención. |
| G-04 | Cubierto | Modificar hacia franja llena, lavador ocupado o fecha con 2 reservas | TC-115 y TC-116. |
| G-05 | Cubierto | Dos registros simultáneos del mismo documento con claves de idempotencia distintas | TC-117. |
| G-06 | Cubierto | Lavador inactivo no se ofrece; cuarto lavador no amplía el cupo | TC-118 (el cuarto lavador ya lo cubre TC-020). |
| G-07 | Cubierto | Política de contraseña en el flujo de recuperación | TC-119. |
| G-08 | Cubierto | Push que responde después de enviado el SMS | TC-120. |
| G-09 | Cubierto | Baja de lavador con varias reservas (unas reasignables, otras no) y validez del QR tras reasignar | TC-121 y TC-122. |

Ya declarados sin cobertura en la estrategia RBT: conflictos de sincronización, fuerza bruta, fallo de boleta, cobro sin conexión, carga y usabilidad.

## 1. Test Charters (SBTM)

| Charter | Duración | Explorar | Con | Para descubrir | Cobertura |
|---|---|---|---|---|---|
| 01 | 60 min | el ciclo de vida del QR y el ingreso | un recepcionista apurado, red inestable, 2 tablets y reloj controlado | atenciones perdidas, duplicadas o clientes bloqueados | G-03, HU-02, HU-05 |
| 02 | 60 min | reservas, modificación y cuentas | un cliente malicioso, 2 dispositivos y un interceptor HTTP | sobreventa, acceso a datos ajenos y duplicados | G-01, G-04, G-05, G-06, G-07 |
| 03 | 60 min | baja de lavadores, cobro y reporte | un administrador que opera a mitad del día | comisiones mal asignadas y cajas que no cuadran | G-02, G-09, HU-06, HU-07 |

## 2. Hipótesis de prueba (SFDPOT)

| ID | Charter | Dimensión | Hipótesis | Experimento | Señal de fallo |
|---|:-:|---|---|---|---|
| HYP-01 | 01 | Operations | Un QR consumido puede permitir la atención por otra vía | Escanear, cerrar la app y enviar el ingreso por API sin reescanear, más tarde | Se crea la atención |
| HYP-02 | 01 | Time | Un reloj de tablet desfasado puede alterar la ventana de escaneo | Adelantar 15 min el reloj de la tablet, no el del servidor | Se acepta o rechaza según la tablet |
| HYP-03 | 01 | Time | El proceso de inasistencia puede marcar a quien está siendo registrado | Escanear 10:10 y guardar 10:12 | La reserva pasa a "No asistió" |
| HYP-04 | 01 | Structure | La cola sin conexión puede perderse si la sesión se revoca o se cierra | Guardar sin red, cerrar sesión o dar de baja, reconectar | Fotos o estados perdidos sin aviso |
| HYP-05 | 01 | Platform | La cámara de la tablet puede entregar HEIC o fotos de más de 10 MB | Tomar fotos desde la app, sin adjuntar archivos preparados | Rechazo sin mensaje claro |
| HYP-06 | 02 | Function | Modificar puede liberar el cupo antiguo sin asegurar el nuevo | Modificar a una franja que otro llena a la vez | Se pierde la reserva original |
| HYP-07 | 02 | Function | La API puede autorizar por sesión y no por dueño | Cambiar el ID en PUT y DELETE de reservas | Se altera la reserva ajena |
| HYP-08 | 02 | Data | El correo puede distinguir mayúsculas o espacios | Registrar `Ana.Perez@Dominio.com ` | Segunda cuenta con el mismo correo |
| HYP-09 | 02 | Data | Placa y nota pueden validarse distinto en app y servidor | `abc-123`, nota de 100 emojis, `.gif` renombrado a `.png` | Error 500, texto cortado o archivo aceptado |
| HYP-10 | 03 | Time | El bloqueo de baja puede fallar si un ingreso ocurre a la vez | Escanear el QR y dar de baja al lavador al mismo tiempo | Auto pendiente con lavador "Inactivo" |
| HYP-11 | 03 | Time | El reporte puede agrupar por fecha de reserva, de pago o UTC | Lavar el día N, pagar el N+1 y pagar a las 23:59 | El ingreso cae en otro día |
| HYP-12 | 03 | Operations | El botón Atrás o un corte al pagar puede dejar caja sin saber si cobró | Cortar la red al confirmar; volver atrás tras pagar | Segundo cobro posible o pago sin boleta |

## 3. Hoja de sesión SBTM

### SBTM-000: revisión de la matriz (realizada)

**Tester:** Claude · **Fecha:** 2026-12-12 · **Entorno:** documentos · **TBS:** no aplica

| ID | Tipo | Severidad | Hallazgo |
|---|---|---|---|
| FIND-01 | Defecto de la matriz | Alta | TC-064, 030, 031, 095 y 113 pueden dar un veredicto falso. |
| FIND-02 | Defecto de la matriz | Media | TC-032 mal trazado. |
| FIND-03 | Inconsistencia documental | Media | La auditoría v22 aún describe escaneo sin conexión (HU-02 y HU-05), contra la regla confirmada el 2026-12-11. |
| FIND-04 | Duda | Alta | Resuelto: el QR se consume al escanear y no se realiza la atención si ya no sirve. |
| FIND-05 | Duda | Alta | Resuelto: bloquean "En espera", "En lavado" y "En secado"; "Listo para recoger" no. |
| FIND-06 | Duda | Media | ¿"Por día" en el reporte es la fecha de pago o la de reserva? |
| FIND-07 | Mejora de usabilidad | Baja | Definir mensajes para QR fuera de ventana y placa con formato inválido. |

### Plantilla para las sesiones 01 a 03

- **ID:** `SBTM-00_` · **Tester:** `____` · **Fecha:** `____` · **Entorno:** `QA` · **Charter:** `__`
- **TBS:** Testing `__%` · Investigación de bugs `__%` · Setup `__%`

| Hora | Nota de exploración | Hipótesis |
|---|---|---|
| | | |

| ID | Tipo (Bug / Duda / UX) | Severidad | Descripción | Pasos | Evidencia |
|---|---|---|---|---|---|
| | | | | | |

### Próximos pasos

1. Ejecutar los charters en QA con reloj controlable y proveedores push y SMS simulados.
