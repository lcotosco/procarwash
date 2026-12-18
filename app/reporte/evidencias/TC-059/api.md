# TC-059: llamadas a la API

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

## 4. POST /api/staff/login → 200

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
  "names": "Recepcionista",
  "role": "Recepcionista",
  "mustChangePassword": false
}
```

## 5. POST /api/client/login → 200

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

## 6. POST /api/client/reservations → 201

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
  "qr": "CW-7e67e43621f6bd3fffa45307-ef9b27476a1ceea9"
}
```

## 7. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-7e67e43621f6bd3fffa45307-ef9b27476a1ceea9"
}
```

Respuesta:

```json
{
  "id": 1,
  "ticket": "***",
  "vehicle": "Sedán",
  "package": "Básico",
  "date": "2026-12-15",
  "hour": 10
}
```

## 8. POST /api/staff/attentions/1/intake → 422

Petición:

```json
{
  "ticket": "***",
  "plate": "ABC-123",
  "photos": [
    {
      "data": "/9j/4AEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB… (1398104 caracteres)"
    },
    {
      "data": "/9j/4AEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB… (1398104 caracteres)"
    },
    {
      "data": "/9j/4AEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB… (1398104 caracteres)"
    },
    {
      "data": "/9j/4AEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB… (1398104 caracteres)"
    }
  ]
}
```

Respuesta:

```json
{
  "code": "TOO_MANY_PHOTOS",
  "message": "Máximo 3 fotografías",
  "field": "photos"
}
```

## 9. POST /api/staff/attentions/1/intake → 422

Petición:

```json
{
  "ticket": "***",
  "plate": "ABC-123",
  "note": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
}
```

Respuesta:

```json
{
  "code": "NOTE_TOO_LONG",
  "message": "La nota admite máximo 100 caracteres",
  "field": "note"
}
```

