# TC-108: Bloquear la baja solo con autos pendientes

**Resultado:** Aprobado (237 ms)

**Trazabilidad:** HU-08 / AC-08

**Tipo:** Negativo

**Técnica:** Tabla de Decisión

**Precondiciones:** Cuatro lavadores activos, cada uno con un auto: AT-300 de Juan "En lavado", AT-301 de Pedro "En secado", AT-302 de Luis "En espera" y AT-303 de Mario "Listo para recoger" sin pagar; Juan con una reserva futura

**Pasos:** 1. Intentar dar de baja a cada uno. 2. Consultar usuarios, atenciones y reserva.

**Datos de Entrada:** [1] Juan Quispe; [2] Pedro Díaz; [3] Luis Rojas; [4] Mario Torres

**Resultado Esperado:** [1] a [3]: HTTP 409 con "Lavador con asignación en curso y/o pendiente"; siguen "Activo" con su sesión; atenciones y reserva futura sin cambios ni notificaciones. [4]: HTTP 200; Mario queda "Inactivo" y AT-303 sigue asignada a él

## Evidencias

- [api.md](api.md)
- [base-de-datos.md](base-de-datos.md)
- [mensajes.log](mensajes.log)
