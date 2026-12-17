# TC-130: llamadas a la API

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
  "qr": "CW-3db616057ef6cc0e1231ee1c-159a96e9823126f0"
}
```

## 7. GET /api/client/reservations → 200

Respuesta:

```json
{
  "reservations": [
    {
      "id": 1,
      "date": "2026-12-15",
      "hour": 10,
      "vehicle": "Sedán",
      "package": "Básico",
      "washerId": 1,
      "washer": "Juan Quispe",
      "qr": null,
      "updatedAt": null,
      "status": "No asistió",
      "notice": null
    }
  ]
}
```

## 8. GET /api/client/slots?date=2026-12-15 → 200

Respuesta:

```json
{
  "date": "2026-12-15",
  "today": "2026-12-15",
  "slots": [
    {
      "hour": 9,
      "label": "09:00",
      "remaining": 0,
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
      "remaining": 0,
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
      "remaining": 0,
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

