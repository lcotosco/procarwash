# TC-028: llamadas a la API

## 1. POST /api/staff/login → 200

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
  "names": "Juan",
  "role": "Lavador",
  "mustChangePassword": false
}
```

## 2. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112234",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Luis",
  "role": "Lavador",
  "mustChangePassword": false
}
```

## 3. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112235",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Pedro",
  "role": "Lavador",
  "mustChangePassword": false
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

## 5. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-402b866a7c090d4c57ae9b2c-90fad0ee458c5f6b"
}
```

## 6. PUT /api/client/reservations/1 → 422

Petición:

```json
{
  "package": "Completo"
}
```

Respuesta:

```json
{
  "code": "CHANGE_TOO_LATE",
  "message": "Solo se puede modificar o cancelar hasta 2 horas antes"
}
```

## 7. DELETE /api/client/reservations/1 → 422

Respuesta:

```json
{
  "code": "CHANGE_TOO_LATE",
  "message": "Solo se puede modificar o cancelar hasta 2 horas antes"
}
```

## 8. GET /api/client/reservations/1 → 200

Respuesta:

```json
{
  "id": 1,
  "date": "2026-12-15",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1,
  "washer": "Juan Quispe",
  "qr": "CW-402b866a7c090d4c57ae9b2c-90fad0ee458c5f6b",
  "updatedAt": null,
  "status": "Reservada",
  "notice": null
}
```

