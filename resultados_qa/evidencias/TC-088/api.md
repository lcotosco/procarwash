# TC-088: llamadas a la API

## 1. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40000001",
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
  "username": "40000002",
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

## 3. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200002",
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

## 4. POST /api/staff/password → 422

Petición:

```json
{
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

## 5. POST /api/staff/password → 422

Petición:

```json
{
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

## 6. POST /api/staff/password → 422

Petición:

```json
{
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

## 7. GET /api/staff/cashier → 403

Respuesta:

```json
{
  "code": "PASSWORD_CHANGE_REQUIRED",
  "message": "Debe cambiar la clave temporal"
}
```

