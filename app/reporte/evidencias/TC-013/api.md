# TC-013: llamadas a la API

## 1. POST /api/client/recover → 202

Petición:

```json
{
  "email": "ana.perez@dominio.com"
}
```

Respuesta:

```json
{
  "message": "Si el correo está registrado, recibirás un enlace"
}
```

## 2. POST /api/client/recover → 202

Petición:

```json
{
  "email": "nadie@dominio.com"
}
```

Respuesta:

```json
{
  "message": "Si el correo está registrado, recibirás un enlace"
}
```

