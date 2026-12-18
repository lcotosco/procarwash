# TC-093: llamadas a la API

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
  "names": "Administrador",
  "role": "Administrador",
  "mustChangePassword": false
}
```

## 4. POST /api/staff/users/2/deactivate → 200

Respuesta:

```json
{
  "id": 2,
  "status": "Inactivo",
  "reservations": []
}
```

## 5. POST /api/staff/users/3/deactivate → 409

Respuesta:

```json
{
  "code": "MIN_ADMINS",
  "message": "Debe haber al menos 2 administradores activos"
}
```

