# TC-015: llamadas a la API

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

## 2. POST /api/client/reset → 200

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

## 4. POST /api/client/login → 200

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

## 5. POST /api/client/login → 401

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
  "code": "INVALID_CREDENTIALS",
  "message": "Credenciales incorrectas"
}
```

