# TC-019: llamadas a la API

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

## 5. POST /api/client/login → 200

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
  "qr": "CW-c0ccda75e964329d51b621e2-a98c9f5b14a68b15"
}
```

## 7. POST /api/client/login → 200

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

## 8. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-3bf7c1a170aaeab73747a306-f75399f218f569e7"
}
```

## 9. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 10,
  "vehicle": "SUV",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 3,
  "qr": "CW-f8335d510ad0db6114198bc4-a1460787cae9d3a2"
}
```

## 10. GET /api/client/slots?date=2026-12-15 → 200

Respuesta:

```json
{
  "date": "2026-12-15",
  "today": "2026-12-14",
  "slots": [
    {
      "hour": 9,
      "label": "09:00",
      "remaining": 3,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        },
        {
          "id": 2,
          "name": "Luis Rojas",
          "available": true
        },
        {
          "id": 3,
          "name": "Pedro Díaz",
          "available": true
        }
      ]
    },
    {
      "hour": 10,
      "label": "10:00",
      "remaining": 0,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": false
        },
        {
          "id": 2,
          "name": "Luis Rojas",
          "available": false
        },
        {
          "id": 3,
          "name": "Pedro Díaz",
          "available": false
        }
      ]
    },
    {
      "hour": 11,
      "label": "11:00",
      "remaining": 3,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        },
        {
          "id": 2,
          "name": "Luis Rojas",
          "available": true
        },
        {
          "id": 3,
          "name": "Pedro Díaz",
          "available": true
        }
      ]
    },
    {
      "hour": 12,
      "label": "12:00",
      "remaining": 3,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        },
        {
          "id": 2,
          "name": "Luis Rojas",
          "available": true
        },
        {
          "id": 3,
          "name": "Pedro Díaz",
          "available": true
        }
      ]
    },
    {
      "hour": 15,
      "label": "15:00",
      "remaining": 3,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        },
        {
          "id": 2,
          "name": "Luis Rojas",
          "available": true
        },
        {
          "id": 3,
          "name": "Pedro Díaz",
          "available": true
        }
      ]
    },
    {
      "hour": 16,
      "label": "16:00",
      "remaining": 3,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        },
        {
          "id": 2,
          "name": "Luis Rojas",
          "available": true
        },
        {
          "id": 3,
          "name": "Pedro Díaz",
          "available": true
        }
      ]
    },
    {
      "hour": 17,
      "label": "17:00",
      "remaining": 3,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        },
        {
          "id": 2,
          "name": "Luis Rojas",
          "available": true
        },
        {
          "id": 3,
          "name": "Pedro Díaz",
          "available": true
        }
      ]
    }
  ]
}
```

