# TC-081: llamadas a la API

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

