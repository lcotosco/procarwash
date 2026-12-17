# TC-119: llamadas a la API

## 1. POST /api/client/recover → 202

Petición:

```json
{
  "email": "c45678912@dominio.com"
}
```

Respuesta:

```json
{
  "message": "Si el correo está registrado, recibirás un enlace"
}
```

## 2. POST /api/client/reset → 422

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
  "code": "PASSWORD_FORMAT",
  "message": "Contraseña no cumple formato",
  "field": "password"
}
```

## 3. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678912",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Ana",
  "pushEnabled": false
}
```

## 4. POST /api/client/recover → 202

Petición:

```json
{
  "email": "c45678912@dominio.com"
}
```

Respuesta:

```json
{
  "message": "Si el correo está registrado, recibirás un enlace"
}
```

## 5. POST /api/client/reset → 422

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
  "code": "PASSWORD_FORMAT",
  "message": "Contraseña no cumple formato",
  "field": "password"
}
```

## 6. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678912",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Ana",
  "pushEnabled": false
}
```

## 7. POST /api/client/recover → 202

Petición:

```json
{
  "email": "c45678912@dominio.com"
}
```

Respuesta:

```json
{
  "message": "Si el correo está registrado, recibirás un enlace"
}
```

## 8. POST /api/client/reset → 422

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
  "code": "PASSWORD_FORMAT",
  "message": "Contraseña no cumple formato",
  "field": "password"
}
```

## 9. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678912",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Ana",
  "pushEnabled": false
}
```

