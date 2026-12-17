# TC-148: llamadas a la API

## 1. POST /api/client/login → 200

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

## 2. POST /api/client/login → 200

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

## 3. POST /api/client/recover → 202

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

## 5. GET /api/client/reservations → 401

Respuesta:

```json
{
  "code": "SESSION_REVOKED",
  "message": "Sesión no válida"
}
```

## 6. GET /api/client/reservations → 401

Respuesta:

```json
{
  "code": "SESSION_REVOKED",
  "message": "Sesión no válida"
}
```

## 7. POST /api/client/login → 200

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

## 8. GET /api/client/reservations → 200

Respuesta:

```json
{
  "reservations": []
}
```

