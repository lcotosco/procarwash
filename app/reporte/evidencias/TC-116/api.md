# TC-116: llamadas a la API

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
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-07ce448648f2a5179028e80d-35991ad9769396d3"
}
```

## 6. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-0384e0ee964292cd261bd452-b404cfa6e66dc742"
}
```

## 7. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 3,
  "qr": "CW-46db47b08bd336a57c08430b-0f3e613ee7ef8e6c"
}
```

## 8. PUT /api/client/reservations/1 → 409

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 16
}
```

Respuesta:

```json
{
  "code": "DAILY_LIMIT_REACHED",
  "message": "Máximo dos reservas por día"
}
```

## 9. GET /api/client/reservations/1 → 200

Respuesta:

```json
{
  "id": 1,
  "date": "2026-12-15",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1,
  "washer": "Juan Quispe",
  "qr": "CW-07ce448648f2a5179028e80d-35991ad9769396d3",
  "updatedAt": null,
  "status": "Reservada",
  "notice": null
}
```

