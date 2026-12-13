# Car Wash: implementación de HU-01 a HU-08

Aplicación web (cliente y tablet del personal) con su API y las pruebas de los 122 casos de `../Casos-Prueba-HU-Carwash.csv`.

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

## Alcance de las pruebas

- **Reloj controlado:** las pruebas fijan la fecha y la hora; los plazos de 10 min, 15 min y 30 s no se esperan en tiempo real.
- **Proveedores simulados:** no se envía ningún correo, SMS ni push real.
- **Tiempos (TC-036, TC-080):** medidos en el equipo local. No demuestran el p99 en producción ni con usuarios simultáneos.
- **Concurrencia:** las peticiones simultáneas se atienden en un solo proceso. No se probó con varias instancias del servidor.
- **Interfaz:** probada en navegador de escritorio sin cabeza, no en móviles ni tablets físicas.
- **QR:** no se verificó con un lector. Escanéalo con un teléfono antes de darlo por válido.

## Decisiones tomadas donde los requisitos no decían nada

Revísalas con el Product Owner.

1. El ingreso exige un ticket que entrega el escaneo. Si la app se cierra sin guardar, la atención no se realiza.
2. Un auto escaneado y aún sin ingreso bloquea la baja del lavador durante la hora de su franja.
3. El reporte agrupa por fecha de pago en hora Perú (duda FIND-06 de la revisión SBTM).
4. Cualquier modificación de una reserva, incluso solo de paquete, genera un QR nuevo.
5. Nombres y apellidos: máximo 60 caracteres; correo: máximo 100.
6. Las tablets reconocidas se registran en la tabla `devices`; no hay pantalla para administrarlas.

## Pendiente antes de producción

- HTTPS (necesario para el Service Worker fuera de `localhost`).
- Proveedores reales de correo, SMS y push.
- Límite de intentos de inicio de sesión y de recuperación, y caducidad de sesiones.
- Alta de los dos primeros administradores y de las tablets (hoy solo con los datos de demostración).
- Respaldo de la base de datos.
