# TC-202: llamadas a la API

## 1. POST /api/staff/login → 200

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

## 2. POST /api/staff/login → 401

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

## 5. POST /api/staff/login → 423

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

