# TC-094: llamadas a la API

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
  "username": "40112266",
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

## 4. GET /api/staff/cashier → 200

Respuesta:

```json
{
  "attentions": []
}
```

## 5. POST /api/staff/users/3/deactivate → 200

Respuesta:

```json
{
  "id": 3,
  "status": "Inactivo",
  "reservations": []
}
```

## 6. GET /api/staff/cashier → 401

Respuesta:

```json
{
  "code": "SESSION_REVOKED",
  "message": "Sesión no válida"
}
```

## 7. POST /api/staff/login → 401

Petición:

```json
{
  "username": "40112266",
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

