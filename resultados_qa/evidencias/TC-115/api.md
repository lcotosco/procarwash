# TC-115: llamadas a la API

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
  "qr": "CW-38b62515e2d945c949b6f130-a20c98a1e1bc315c"
}
```

## 6. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "70000000",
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

## 7. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-cedf8fb9397cdb2cc814bb4f-9ca41e086add928e"
}
```

## 8. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "70000001",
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

## 9. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 3,
  "qr": "CW-d18ceeacc21d589779eb7568-19c47ff199dc4e6c"
}
```

## 10. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "70000002",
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

## 11. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 4,
  "qr": "CW-c9d378e7901984419b4a1854-9daa8513de0d90c4"
}
```

## 12. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "70000009",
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

## 13. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 5,
  "qr": "CW-af99c2bd77c67c60d977e693-a137a93fa029c773"
}
```

## 14. PUT /api/client/reservations/1 → 409

Petición:

```json
{
  "hour": 11
}
```

Respuesta:

```json
{
  "code": "SLOT_FULL",
  "message": "No hay cupo en este horario. Elige otra fecha."
}
```

## 15. PUT /api/client/reservations/1 → 409

Petición:

```json
{
  "hour": 12,
  "washerId": 1
}
```

Respuesta:

```json
{
  "code": "WASHER_NOT_AVAILABLE",
  "message": "El lavador no está disponible"
}
```

## 16. GET /api/client/reservations/1 → 200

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
  "qr": "CW-38b62515e2d945c949b6f130-a20c98a1e1bc315c",
  "updatedAt": null,
  "status": "Reservada",
  "notice": null
}
```

