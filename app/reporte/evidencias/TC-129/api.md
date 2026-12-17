# TC-129: llamadas a la API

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

## 2. POST /api/client/login → 200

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

## 3. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "71234567",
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

## 4. POST /api/client/reservations → 201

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
  "qr": "CW-a94bc3661a07a2490d7f1ee2-9a02d0af15cf958c"
}
```

## 5. GET /api/client/slots?date=2026-12-15 → 200

Respuesta:

```json
{
  "date": "2026-12-15",
  "today": "2026-12-14",
  "slots": [
    {
      "hour": 9,
      "label": "09:00",
      "remaining": 1,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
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
        }
      ]
    },
    {
      "hour": 11,
      "label": "11:00",
      "remaining": 1,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        }
      ]
    },
    {
      "hour": 12,
      "label": "12:00",
      "remaining": 1,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        }
      ]
    },
    {
      "hour": 15,
      "label": "15:00",
      "remaining": 1,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        }
      ]
    },
    {
      "hour": 16,
      "label": "16:00",
      "remaining": 1,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        }
      ]
    },
    {
      "hour": 17,
      "label": "17:00",
      "remaining": 1,
      "washers": [
        {
          "id": 1,
          "name": "Juan Quispe",
          "available": true
        }
      ]
    }
  ]
}
```

## 6. POST /api/client/reservations → 409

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
  "code": "NO_WASHER_AVAILABLE",
  "message": "No hay lavadores libres en este horario. Elige otra franja."
}
```

