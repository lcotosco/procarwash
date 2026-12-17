# Car Wash: implementación de HU-01 a HU-08

Aplicación web (cliente y tablet del personal) con su API y las pruebas de los 205 casos de `../Casos-Prueba-HU-Carwash.csv`.

## Requisitos

- Node.js 24 o superior. No hay dependencias que instalar (`npm install` no es necesario).
- Microsoft Edge o Google Chrome para los casos de interfaz. Otra ruta: variable `BROWSER_PATH`.

## Uso

```powershell
npm start
```

Abre `http://localhost:3000`. Los usuarios de demostración están en `src/seed.js`; la tablet usa el código `TABLET-DEMO-01`. Los correos, SMS y push simulados (claves temporales, enlaces de recuperación) se imprimen en la consola.

```powershell
npm test
```

Genera `reporte/Resultados.md` y `reporte/Resultados.csv` con el veredicto de cada TC. Un solo grupo de casos: `node tests/run.js TC-07` (no regenera el informe).

`npm run evidencias` ejecuta lo mismo y además genera `reporte/evidencias/` con una carpeta por caso (capturas, llamadas a la API, mensajes simulados y estado final de la base).

## Tecnologías

| Capa | Tecnología | Motivo |
|---|---|---|
| API | Node.js (`node:http`) | Sin dependencias; SSE para tiempo real |
| Datos | SQLite (`node:sqlite`) | `BEGIN IMMEDIATE`, índices únicos y triggers (RNF-01, RNF-04) |
| Interfaz | HTML, CSS y JavaScript | Se usa en móvil y tablet |
| Sin conexión | IndexedDB y Service Worker | Cola de ingresos y estados (RNF-02) |
| Seguridad | scrypt, sesiones revocables, autorización por rol en servidor | RNF-04 |
| Pruebas | `node:test` y Edge/Chrome por DevTools Protocol | API, base de datos e interfaz |

## Estructura

```
src/app.js            rutas, roles, eventos en tiempo real
src/services/         auth, reservations, operations (recepción, lavado, caja), reports, users, notifications
src/providers.js      correo, SMS y push simulados
public/               cliente.html, personal.html, cola offline, generador QR
tests/huNN.test.js    un test por TC, agrupados por historia
```

## Trazabilidad

| Historia | Pruebas |
|---|---|
| HU-01 Registro e inicio de sesión | `tests/hu01.test.js` |
| HU-02 Reservas y capacidad | `tests/hu02.test.js` |
| HU-03 Estados y notificaciones | `tests/hu03.test.js` |
| HU-04 Lavador | `tests/hu04.test.js` |
| HU-05 Recepción | `tests/hu05.test.js` |
| HU-06 Caja | `tests/hu06.test.js` |
| HU-07 Reporte | `tests/hu07.test.js` |
| HU-08 Usuarios | `tests/hu08.test.js` |
| Reglas de la versión 2 de las historias (TC-123 a TC-209): cuentas, bloqueos, tablets, claves temporales | `tests/v2-cuentas.test.js` |
| Reglas de la versión 2: reservas, QR firmado, avisos sin entregar, búsqueda manual, versiones | `tests/v2-reservas.test.js` |
| Reglas de la versión 2: boletas, reportes, correcciones del administrador | `tests/v2-caja.test.js` |
| Interfaz responsive y experiencia de usuario (UX-01 a UX-09, fuera de la matriz TC y del informe) | `tests/ux.test.js` |

## Alcance de las pruebas

- **Reloj controlado:** las pruebas fijan la fecha y la hora; los plazos de 10 min, 15 min y 30 s no se esperan en tiempo real.
- **Proveedores simulados:** no se envía ningún correo, SMS ni push real.
- **Tiempos (TC-036, TC-080, TC-153, TC-164, TC-165):** medidos en el equipo local. No demuestran el p99 en producción ni con usuarios simultáneos.
- **Concurrencia:** las peticiones simultáneas se atienden en un solo proceso. No se probó con varias instancias del servidor.
- **Interfaz:** probada en navegador de escritorio sin cabeza, no en móviles ni tablets físicas.
- **QR:** no se verificó con un lector. Escanéalo con un teléfono antes de darlo por válido.

## Decisiones tomadas donde los requisitos no decían nada

Revísalas con el Product Owner.

1. Escanear solo valida el QR y entrega un ticket firmado. El QR se consume al guardar el ingreso: si la app se cierra antes, se puede volver a escanear dentro de la ventana (15 min antes a 10 min después, ambos inclusive).
2. Un auto con ingreso guardado y sin terminar bloquea la baja del lavador; uno "Listo para recoger" no.
3. El reporte agrupa por fecha de pago en hora Perú (duda FIND-06 de la revisión SBTM).
4. Cualquier modificación de una reserva, incluso solo de paquete, genera un QR nuevo.
5. Nombres, apellidos y correo: máximo 60 caracteres.
6. Las tablets reconocidas las administra el administrador (pantalla "Administración"). La carga inicial (`bootstrap` en `src/seed.js`) crea 2 administradores con clave temporal y 1 tablet.
7. Los botones "Generar" (reporte) y "Registrar" (usuarios) se deshabilitan mientras dura la petición. El resto de botones críticos solo muestran `aria-busy` y dependen de la clave de idempotencia del servidor (las pruebas de doble toque TC-010, TC-047, TC-099 y TC-106 necesitan que ambas peticiones lleguen).
8. TC-208 dice "Sedán Básico" con total 25.00; la tarifa de 25.00 es Camioneta Básico, y la prueba usa ese vehículo. Conviene corregir la matriz.
9. Una reserva sin escanear pasa a "No asistió" al llegar cualquier petición después de la ventana, excepto el escaneo y la búsqueda manual, que evalúan la ventana con la hora exacta ("QR fuera del horario de atención").
10. La hora de corte del reporte es la hora de la consulta; los pagos posteriores no entran en ese informe.

## Pendiente antes de producción

- HTTPS (necesario para el Service Worker fuera de `localhost`).
- Proveedores reales de correo, SMS y push.
- Caducidad de sesiones.
- Integrar el servicio real de boletas (hoy simulado en `providers.printReceipt`).
- Las pruebas de rendimiento (TC-036, TC-080, TC-153, TC-164, TC-165) miden el servidor local con proveedores simulados, no producción.
- Respaldo de la base de datos.
