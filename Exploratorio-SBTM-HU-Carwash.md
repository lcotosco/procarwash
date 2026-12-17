# Reevaluación exploratoria SBTM: matriz de casos funcionales Car Wash

**Fecha:** 2026-12-17 · **Evaluado:** sección 3 y apéndices C a E de [Criterios-y-Casos-HU-Carwash.md](Criterios-y-Casos-HU-Carwash.md) (202 casos, TC-001 a TC-203 sin TC-135) · **Apoyo:** [HU-Carwash.md](HU-Carwash.md) del 2026-12-17, [Auditoria-HU-Carwash-v32.md](Auditoria-HU-Carwash-v32.md), [Estrategia-RBT-HU-Carwash.md](Estrategia-RBT-HU-Carwash.md) · **Evaluación anterior:** 2026-12-12 (113 casos)

> **Alcance:** es una revisión de documentos. No se ejecutó ningún caso ni se probó el sistema. "Apto" significa que no se encontró un defecto en la redacción del caso, no que la funcionalidad funcione. Las citas `L158` son líneas de HU-Carwash.md.

> **Actualización 2026-12-17:** las correcciones de este informe se aplicaron en la matriz, el CSV y la estrategia RBT. TC-154, TC-156 y TC-183 se fusionaron en TC-125, TC-020 y TC-138 (la matriz tiene **199 casos**), y TC-129 se reescribió. Para D-01 se alineó TC-053 con la HU (HTTP 422); falta que el Product Owner lo confirme. Los huecos G-10 a G-15 se cubrieron con TC-204 a TC-209 (la matriz tiene **205 casos**). D-03 sigue abierta: TC-209 solo prueba que un rol distinto del administrador no puede revertir. La tabla de abajo describe la matriz **antes** de corregir.

## Veredicto

**La matriz está bien encaminada, pero 5 casos contradicen la HU vigente o no se pueden preparar. Corríjalos antes de ejecutar.**

| Resultado | Casos |
|---|--:|
| Apto | 179 |
| Ajustar, severidad alta (contradice la HU o no se puede preparar) | 5 |
| Ajustar, severidad media (puede dar un veredicto falso) | 6 |
| Ajustar, severidad baja (oráculo flojo, notación o redundancia) | 12 |
| **Total** | **202** |

**De la evaluación anterior:** los 21 casos corregidos y los 9 huecos (TC-114 a TC-122) quedaron bien aplicados. Los conteos por historia y tipo de la tabla resumen coinciden con la matriz y con el CSV (202 filas, sin IDs repetidos).

**Estado de ejecución** (según la [estrategia RBT](Estrategia-RBT-HU-Carwash.md)): 120 casos pasaron en la corrida automatizada con reloj, base de datos y proveedores simulados, y 82 no tienen evidencia. Esa corrida es anterior a las reglas del 2026-12-17, así que no valida TC-052, TC-107 ni los casos nuevos.

## Casos a ajustar

### Severidad alta

| Caso | Problema | Corrección propuesta |
|---|---|---|
| TC-054 | Espera "1 HTTP 200 y 1 HTTP 409" al **escanear** a la vez. Desde el 2026-12-17 el QR no se consume al escanear (L159), así que ambas tablets escanean bien. La carrera está al **guardar**: "solo una crea la atención". | Ambas escanean y reciben 200; guardar el ingreso desde las dos a la vez da 1 atención y la otra rechazada. |
| TC-053 | Espera HTTP 409 `QR_ALREADY_USED`. La HU dice que un QR usado, cancelado o inválido da "QR no disponible" con HTTP 422 (L158). | Alinear con 422, o aclarar el código con el Product Owner (duda D-01). |
| TC-044 | Para "Cerrado a En lavado" y "No asistió a En lavado" espera HTTP 409. La HU dice HTTP 403 (L142) y TC-172 ya lo prueba con 403. | Quitar esas dos filas de TC-044 o indicar que las envía el administrador (que sí recibe 409 en TC-195). |
| TC-175 | Pide 4 reservas a las 10:00 de 4 clientes. El máximo es 3 reservas por franja, así que no se puede preparar. | Usar 3 franjas distintas o repartir las 4 pruebas (09:44, 09:45, 10:10, 10:11) en 2 casos. |
| TC-129 | Precondición imposible: "2 reservas" con "3 lavadores activos asignados". Cada reserva ocupa un lavador. Además repite el paso 3 de TC-155. | Eliminarlo o reducir los lavadores activos a 2, ambos con reserva. |

### Severidad media

| Caso | Problema | Corrección propuesta |
|---|---|---|
| TC-134 | Las dos iteraciones usan el mismo QR. Tras guardar "abc-123" la atención ya existe, así que "AB#-123" falla por otra causa. | Un QR por iteración. |
| TC-032 | Dice que a las 10:08 "se acepta y queda En espera". La atención pasa a "En espera" al **guardar**, no al escanear. | Agregar el guardado, o cambiar el resultado a "escaneo aceptado". |
| TC-161 | Igual: "R-300 pasa a En espera con HTTP 200" mezcla revertir, escanear y guardar. | Separar el resultado de la reversión (HTTP 200) del escaneo (HTTP 200) y del guardado. |
| TC-143 | La HU dice que al revocar una tablet se cierran sus sesiones **al instante** (AC-11). El caso solo prueba un ingreso nuevo. | Agregar un paso con el token anterior, esperado HTTP 401. |
| TC-173 | "Refresco automático" sin plazo. | Fijar el plazo (p. ej., 5 s, como TC-035). |
| TC-128 | Los dos pasos reservan con Juan Quispe en la misma franja. El rechazo del paso 2 puede venir del lavador ocupado, no de la anticipación. | Usar otro lavador en el paso 2. |

### Severidad baja

| Caso | Problema |
|---|---|
| TC-036, TC-080, TC-153, TC-164, TC-165 | "5.000 s" y "2.000 s" se leen como miles de segundos. Además la HU escribe 10.485.760 bytes con puntos de miles. Usar "5 s" o "5000 ms". |
| TC-070, TC-092 | Falta el código o mensaje que fija la HU: `ORDER_NOT_READY` (L179) y "Debe haber al menos 2 administradores activos" (L235). |
| TC-190 | Espera `PASSWORD_CHANGE_REQUIRED` en otras acciones, pero ningún paso invoca otra acción. |
| TC-201 | Con 2 claves no se comprueba que sean aleatorias. Generar al menos 20 y verificar que no se repiten. |
| TC-154, TC-156, TC-183 | Repiten pasos de TC-125, TC-020 y TC-138. Conviene fusionarlos para ahorrar ejecución. |

### Casos aptos

Todos los demás: TC-001 a TC-203 excepto los 23 de arriba y TC-135 (eliminado).

## Integridad del documento

| ID | Hallazgo | Dónde |
|---|---|---|
| FIND-03 | La sección "Actualización 2026-12-16" está dañada: hay restos de la tabla resumen mezclados en 6 líneas ("\| 35 \| 7 \| 17 \| 11 \|…"), faltan los encabezados A y C, y se perdió el inicio del Gherkin de HU-01 (AC-10: bloqueo tras 3 intentos). | Líneas 679 a 705 |
| FIND-04 | El enlace a `Auditoria-HU-Carwash-v23.md` está roto: el archivo no existe. La misma sección dice que el total es 143 casos, y son 202. | Línea 681 |
| FIND-05 | En el Gherkin de AC-10 de HU-02 la columna "libres" debería decir "activos": "2 libres y 2 reservas" daría NO_WASHER_AVAILABLE, que contradice la regla. | AC-10 |
| FIND-06 | Las técnicas mezclaban "EP" y "Partición de equivalencia"; se unificaron en "EP" (6 casos). Los "7 casos sin técnica" que se citaron antes eran filas de las tablas de correcciones, no casos. | CSV |

## Huecos de cobertura

| ID | Prioridad | Falta probar | Por qué importa |
|---|---|---|---|
| G-10 | P1 | Un **cliente** inicia sesión desde un dispositivo no reconocido y entra | La HU excluye a los clientes del control de tablets (L20); solo hay casos de bloqueo a trabajadores (TC-042, TC-197). |
| G-11 | P2 | Búsqueda manual de un cliente con **2 reservas a la misma hora** | Se permiten dos a la misma hora; TC-174 y TC-175 usan una sola. |
| G-12 | P2 | Respuesta perdida después de confirmar el registro | TC-150 no distingue "nunca llegó" de "se procesó y no volvió"; solo el segundo prueba la idempotencia. |
| G-13 | P2 | Recepción, caja y administrador desde tablet no reconocida | L156, L177 y L220 lo exigen; solo se prueba el lavador. |
| G-14 | P3 | Boleta con Carnet de Extranjería | TC-179 solo usa DNI. |
| G-15 | P3 | Revertir "No asistió" sin la condición de la HU | L107 permite revertir si el cliente llegó en la ventana y la tablet no tuvo conexión; TC-161 no verifica la condición. |

## Dudas funcionales

| ID | Pregunta | Para |
|---|---|---|
| D-01 | ¿El QR usado responde HTTP 409 `QR_ALREADY_USED` (TC-053) o HTTP 422 (L158)? | Product Owner / Tech Lead |
| D-02 | Un intento de login durante el bloqueo de 1 hora ¿reinicia el plazo? | Product Owner |
| D-03 | Al revertir "No asistió" ¿se valida que el cliente llegó en la ventana? | Product Owner |
| D-04 | La anticipación de 3 horas ¿se exige también al modificar hacia otra franja? | Product Owner |
| D-05 | La atención queda "En espera" al guardar el ingreso; confirmarlo, porque TC-032 y TC-161 lo dan por escaneo. | Product Owner |

## 1. Test Charters (SBTM)

| Charter | Duración | Explorar | Con | Para descubrir |
|---|---|---|---|---|
| 01 | 60 min | ingreso por QR, ventana, búsqueda manual y reversión de "No asistió" | un recepcionista apurado con 2 tablets, red intermitente y reloj de tablet desfasado | atenciones duplicadas o perdidas, clientes rechazados sin motivo y reglas de ventana mal medidas |
| 02 | 60 min | bloqueo de cuentas, recuperación de clave, sesiones y dispositivos | un atacante de fuerza bruta y un cliente con 2 celulares | bloqueos que no vencen o no se levantan, correos repetidos y sesiones que sobreviven |
| 03 | 60 min | correcciones del administrador, bajas de lavadores, caja y reporte | un administrador que corrige y da de baja mientras caja cobra, con red caída en caja | estados y avisos inconsistentes, comisiones mal asignadas y pagos sin boleta |

## 2. Hipótesis de prueba (SFDPOT)

| ID | Charter | Dimensión | Hipótesis | Experimento | Señal de fallo |
|---|:-:|---|---|---|---|
| HYP-01 | 01 | S - Estructura | Si se borra el almacenamiento local de la tablet con un ingreso en cola, se pierden las fotos sin avisar | Guardar ingreso sin red, borrar datos de la app, reconectar | No hay atención y no hay aviso |
| HYP-02 | 01 | F - Función | Dos tablets que guardan el mismo QR a la vez crean 2 atenciones | Escanear con ambas y guardar al mismo tiempo, 20 repeticiones | Más de 1 atención por reserva |
| HYP-03 | 01 | T - Tiempo | Con la hora de la tablet 15 min adelantada, se acepta un QR fuera de ventana | Adelantar la tablet y escanear a las 09:44 hora del servidor | Escaneo aceptado |
| HYP-04 | 01 | T - Tiempo | Revertir "No asistió" dos veces amplía la ventana | Revertir a las 10:12, esperar 11 min, revertir otra vez | La reserva se vuelve a escanear a las 10:30 |
| HYP-05 | 01 | D - Datos | La búsqueda manual por documento falla con espacios o ceros a la izquierda | Buscar "001234567", "1234567" y " 45678912 " | Sin resultado, o resultado de otro cliente |
| HYP-06 | 02 | O - Operación | Intentos durante el bloqueo envían más de 1 correo de aviso | Bloquear la cuenta y reintentar 10 veces | Más de 1 correo |
| HYP-07 | 02 | T - Tiempo | El contador de recuperación se reinicia al reiniciar el servicio | Solicitar 3 enlaces, reiniciar el servicio, solicitar otro | HTTP 202 en vez de 429 |
| HYP-08 | 02 | S - Estructura | La sesión revocada de una tablet sigue válida por caché | Revocar la tablet y repetir 10 peticiones con el token anterior | Alguna petición con HTTP 200 |
| HYP-09 | 02 | P - Plataforma | La lista de requisitos de contraseña se oculta con zoom 200% o teclado en pantalla | Enfocar el campo en móvil con zoom 200% | Requisitos tapados o cortados |
| HYP-10 | 03 | O - Operación | El administrador corrige un estado mientras el lavador guarda el siguiente | Corregir a "En lavado" y guardar "Listo para recoger" a la vez | Estado final distinto de la última versión; avisos en desorden |
| HYP-11 | 03 | D - Datos | Un pago a las 23:59:59 se agrupa en el día equivocado | Registrar pagos a 23:59:59 y 00:00:00 hora de Perú y generar el reporte | Pago en el día incorrecto |
| HYP-12 | 03 | F - Función | La baja de un lavador no es atómica si el cliente modifica su reserva a la vez | Dar de baja a Juan mientras un cliente cambia la franja de su reserva | Reserva con lavador inactivo o sin QR |

## 3. Hoja de sesión SBTM

### SBTM-001: reevaluación de la matriz (realizada)

**Tester:** Claude · **Fecha:** 2026-12-17 · **Entorno:** documentos · **TBS:** no aplica

| ID | Tipo | Severidad | Hallazgo |
|---|---|---|---|
| FIND-01 | Defecto de la matriz | Alta | TC-054, TC-053, TC-044, TC-175 y TC-129 contradicen la HU o no se pueden preparar. |
| FIND-02 | Defecto de la matriz | Media | TC-134, 032, 161, 143, 173 y 128 pueden dar un veredicto falso. |
| FIND-03 a FIND-06 | Defecto del documento | Media | Sección dañada, enlace roto, "libres" mal nombrado y técnicas mezcladas. |
| FIND-07 | Duda | Alta | D-01: código del QR usado (409 o 422). |
| FIND-08 | Mejora | Baja | Notación numérica de los tiempos ("5.000 s"). |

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

1. Corregir los 23 casos de arriba y reparar la sección dañada del documento.
2. Resolver D-01 a D-05 con el Product Owner.
3. Agregar los casos G-10 a G-15 a la matriz y a la estrategia RBT.
4. Ejecutar los charters 01 a 03 con reloj controlable y proveedores simulados, y registrar los resultados en la plantilla.
