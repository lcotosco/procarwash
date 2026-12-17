# TC-198: llamadas a la API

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
  "names": "Cajero",
  "role": "Cajero",
  "mustChangePassword": false
}
```

## 2. POST /api/staff/devices → 403

Petición:

```json
{
  "id": "TAB-06"
}
```

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 3. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200001",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Recepcionista",
  "role": "Recepcionista",
  "mustChangePassword": false
}
```

## 4. POST /api/staff/devices → 403

Petición:

```json
{
  "id": "TAB-06"
}
```

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

