# TC-206: llamadas a la API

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

## 5. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200004",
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

## 6. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200005",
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

## 7. POST /api/client/login → 200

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

## 8. POST /api/client/reservations → 201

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
  "qr": "CW-e82c1a78e88950c060276701-bef6a0f199fcc1ca"
}
```

## 9. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 10,
  "vehicle": "SUV",
  "package": "Completo",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-3c00298b1aa7c9c2192bef1a-cd1cb7748ad67742"
}
```

## 10. GET /api/staff/reservations/search?doc=45678912 → 200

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
      "washer": "Juan Quispe"
    },
    {
      "id": 2,
      "date": "2026-12-15",
      "hour": 10,
      "vehicle": "SUV",
      "package": "Completo",
      "washer": "Luis Rojas"
    }
  ]
}
```

## 11. POST /api/staff/scan → 200

Petición:

```json
{
  "reservationId": 2
}
```

Respuesta:

```json
{
  "id": 2,
  "ticket": "***",
  "vehicle": "SUV",
  "package": "Completo",
  "date": "2026-12-15",
  "hour": 10
}
```

## 12. POST /api/staff/attentions/2/intake → 201

Petición:

```json
{
  "ticket": "***",
  "plate": "ABC-123"
}
```

Respuesta:

```json
{
  "id": 2,
  "status": "En espera",
  "damage": "Sin daños visibles",
  "photos": 0,
  "plate": "ABC-123"
}
```

