# TC-112: llamadas a la API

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

## 4. POST /api/staff/password → 200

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

## 5. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200003",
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

## 6. POST /api/staff/password → 200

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

