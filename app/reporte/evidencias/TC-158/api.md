# TC-158: llamadas a la API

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
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-d7d6a2d142513257d07182af-670d83365ed19730"
}
```

## 7. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 11,
  "vehicle": "Camioneta",
  "package": "Completo",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-9f62f573e5b4c29ef7c8860c-b7d3d793f469994a"
}
```

## 8. GET /api/client/reservations → 200

Respuesta:

```json
{
  "reservations": [
    {
      "id": 1,
      "date": "2026-12-15",
      "hour": 11,
      "vehicle": "Sedán",
      "package": "Básico",
      "washerId": 1,
      "washer": "Juan Quispe",
      "qr": "CW-d7d6a2d142513257d07182af-670d83365ed19730",
      "updatedAt": null,
      "status": "Reservada",
      "notice": null
    },
    {
      "id": 2,
      "date": "2026-12-15",
      "hour": 11,
      "vehicle": "Camioneta",
      "package": "Completo",
      "washerId": 2,
      "washer": "Luis Rojas",
      "qr": "CW-9f62f573e5b4c29ef7c8860c-b7d3d793f469994a",
      "updatedAt": null,
      "status": "Reservada",
      "notice": null
    }
  ]
}
```

## 9. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-9f62f573e5b4c29ef7c8860c-b7d3d793f469994a"
}
```

Respuesta:

```json
{
  "id": 2,
  "ticket": "***",
  "vehicle": "Camioneta",
  "package": "Completo",
  "date": "2026-12-15",
  "hour": 11
}
```

## 10. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-d7d6a2d142513257d07182af-670d83365ed19730"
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
  "hour": 11
}
```

