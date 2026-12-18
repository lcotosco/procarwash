# TC-126: llamadas a la API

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
  "email": "ana.perez@dominio.com"
}
```

Respuesta:

```json
{
  "message": "Si el correo está registrado, recibirás un enlace"
}
```

## 3. POST /api/client/reset → 410

Petición:

```json
{
  "token": "***",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "LINK_UNUSABLE",
  "message": "Enlace caducado y/o utilizado"
}
```

## 4. POST /api/client/reset → 200

Petición:

```json
{
  "token": "***",
  "password": "***"
}
```

Respuesta:

```json
{
  "message": "Contraseña actualizada"
}
```

