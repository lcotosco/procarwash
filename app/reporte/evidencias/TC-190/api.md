# TC-190: llamadas a la API

## 1. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200000",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Administrador",
  "role": "Administrador",
  "mustChangePassword": false
}
```

## 2. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112267",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Cajero",
  "role": "Cajero",
  "mustChangePassword": false
}
```

## 3. POST /api/staff/login → 401

Petición:

```json
{
  "username": "40112267",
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

## 4. POST /api/staff/login → 401

Petición:

```json
{
  "username": "40112267",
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

## 5. POST /api/staff/login → 401

Petición:

```json
{
  "username": "40112267",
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

## 6. POST /api/staff/login → 423

Petición:

```json
{
  "username": "40112267",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "ACCOUNT_LOCKED",
  "message": "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"
}
```

## 7. POST /api/staff/users/2/reset-password → 200

Respuesta:

```json
{
  "id": 2,
  "message": "Clave temporal enviada por correo"
}
```

## 8. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112267",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Cajero",
  "role": "Cajero",
  "mustChangePassword": true
}
```

## 9. GET /api/staff/cashier → 403

Respuesta:

```json
{
  "code": "PASSWORD_CHANGE_REQUIRED",
  "message": "Debe cambiar la clave temporal"
}
```

## 10. POST /api/staff/password → 200

Petición:

```json
{
  "password": "***"
}
```

Respuesta:

```json
{
  "message": "Contraseña actualizada"
}
```

## 11. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112267",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Cajero",
  "role": "Cajero",
  "mustChangePassword": false
}
```

## 12. POST /api/staff/login → 401

Petición:

```json
{
  "username": "40112267",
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

