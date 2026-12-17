# TC-143: llamadas a la API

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
  "username": "40112233",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Lavador",
  "role": "Lavador",
  "mustChangePassword": false
}
```

## 3. GET /api/staff/my-attentions → 200

Respuesta:

```json
{
  "attentions": []
}
```

## 4. POST /api/staff/devices/revoke → 200

Petición:

```json
{
  "id": "TAB-1"
}
```

Respuesta:

```json
{
  "id": "TAB-1",
  "message": "Tablet revocada"
}
```

## 5. GET /api/staff/my-attentions → 401

Respuesta:

```json
{
  "code": "SESSION_REVOKED",
  "message": "Sesión no válida"
}
```

## 6. POST /api/staff/login → 403

Petición:

```json
{
  "username": "40112233",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "UNKNOWN_DEVICE",
  "message": "Dispositivo no reconocido"
}
```

