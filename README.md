# Car Wash & Detailing

Sistema web para un autolavado: los clientes reservan y siguen su atención desde el celular; el personal (recepción, lavado, caja y administración) trabaja desde tablets reconocidas. El proyecto incluye la aplicación, sus pruebas automatizadas y los documentos de QA que la respaldan.

- **Estado:** 8 historias de usuario implementadas, 205 casos de prueba, 205 aprobados (informe en `app/reporte/Resultados.md`).
- **Tecnología:** Node.js 24 o superior, sin dependencias externas (`node:http`, `node:sqlite`, `node:test`). Base SQLite, eventos en tiempo real con SSE y cola sin conexión con IndexedDB y Service Worker.

## Inicio rápido

```powershell
cd app
npm start
```

Abre `http://localhost:3000`.

| Pantalla | Dirección |
|---|---|
| Inicio | `http://localhost:3000/` |
| Clientes | `http://localhost:3000/cliente.html` |
| Personal (tablet) | `http://localhost:3000/personal.html` |

No hay paso de compilación ni `npm install`. Los usuarios de demostración están en `app/src/seed.js` y la tablet de demostración usa el código `TABLET-DEMO-01`. Los correos, SMS y push son simulados: las claves temporales y los enlaces de recuperación salen por la consola.

## Pruebas

```powershell
cd app
npm test
```

Ejecuta los 205 casos y genera `app/reporte/Resultados.md` y `Resultados.csv`.

```powershell
npm run evidencias
```

Lo mismo, y además crea `app/reporte/evidencias/` con una carpeta por caso (capturas, llamadas a la API, mensajes simulados y estado de la base).

Un grupo de casos: `node tests/run.js TC-12` (no regenera el informe). Los casos de interfaz necesitan Microsoft Edge o Google Chrome; otra ruta: variable `BROWSER_PATH`.

## Qué hace

| Historia | Funcionalidad |
|---|---|
| HU-01 | Registro e inicio de sesión de clientes, bloqueo tras 3 fallos, recuperación de contraseña |
| HU-02 | Reservas con 3 h de anticipación, capacidad por franja, QR firmado, reversión de "No asistió" |
| HU-03 | Estados en tiempo real, avisos push o SMS con reintentos, aviso pendiente en caja |
| HU-04 | Lavador: cambia el estado de su atención, también sin conexión |
| HU-05 | Recepción: escaneo de QR o búsqueda por documento, placa, fotos y nota |
| HU-06 | Caja: cobro en efectivo, boleta con correlativo, reimpresión |
| HU-07 | Reporte de ventas y comisiones por rango de hasta 31 días |
| HU-08 | Usuarios, claves temporales, tablets reconocidas, correcciones del administrador |

## Estructura

```
app/
  src/            servidor: app.js (rutas y roles), db.js, services/, providers.js, seed.js
  public/         interfaz: cliente.html/js, personal.html/js, cola offline, QR
  tests/          huNN.test.js, v2-*.test.js, ux.test.js, run.js (informe)
  reporte/        Resultados.md/.csv, evidencias/, capturas/
  README.md       detalle técnico, decisiones y pendientes de producción
HU-Carwash.md                       historias de usuario
Criterios-y-Casos-HU-Carwash.md     criterios de aceptación (Gherkin)
Casos-Prueba-HU-Carwash.csv         matriz de 205 casos
Estrategia-RBT-HU-Carwash.md        estrategia de pruebas basada en riesgo
Exploratorio-SBTM-HU-Carwash.md     sesiones exploratorias
Auditoria-HU-Carwash-v32.md         auditoría de las historias
```

## Límites conocidos

- Correo, SMS, push y servicio de boletas están **simulados**; hay que integrar los reales.
- Las pruebas de rendimiento miden el servidor local, no producción.
- Falta HTTPS (necesario para el Service Worker fuera de `localhost`), caducidad de sesiones y respaldo de la base.
- El QR no se verificó con un lector físico.

Las decisiones tomadas donde los requisitos no decían nada están en `app/README.md`.
