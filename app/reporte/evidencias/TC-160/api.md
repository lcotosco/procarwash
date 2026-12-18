# TC-160: llamadas a la API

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
  "username": "40112277",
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
  "qr": "CW-a785af994b0d5872747b2f26-079c6dcfc0ea7a1c"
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
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-44b3cead6936bbcdca2419f5-a3732f6af672a644"
}
```

## 8. GET /api/client/slots?date=2026-12-15 → 200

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
      "remaining": 2,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": false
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
      "hour": 11,
      "label": "11:00",
      "remaining": 2,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        },
        {
          "id": 2,
          "name": "Luis Rojas",
          "available": false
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

## 9. DELETE /api/client/reservations/2 → 200

Respuesta:

```json
{
  "id": 2,
  "message": "Reserva cancelada"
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
      "remaining": 2,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": false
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

## 11. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 3,
  "qr": "CW-bb027c246b375a6475d4134b-b562b1908bf78a1d"
}
```

