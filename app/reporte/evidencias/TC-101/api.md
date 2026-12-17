# TC-101: llamadas a la API

## 1. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200000",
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

## 2. POST /api/staff/login → 200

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

## 3. POST /api/staff/login → 200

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

## 4. POST /api/staff/login → 200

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

## 6. POST /api/staff/login → 200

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
  "names": "Recepcionista",
  "role": "Recepcionista",
  "mustChangePassword": false
}
```

## 7. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 10,
  "vehicle": "Camioneta",
  "package": "Completo",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-e55fb3347bd6cfa64b07c03f-4d27ec9ddb2deebc"
}
```

## 8. POST /api/staff/users/2/deactivate → 200

Respuesta:

```json
{
  "id": 2,
  "status": "Inactivo",
  "reservations": [
    "Tu reserva fue reasignada a otro lavador."
  ]
}
```

## 9. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-e55fb3347bd6cfa64b07c03f-4d27ec9ddb2deebc"
}
```

Respuesta:

```json
{
  "id": 1,
  "ticket": "***",
  "vehicle": "Camioneta",
  "package": "Completo",
  "date": "2026-12-15",
  "hour": 10
}
```

## 10. POST /api/staff/attentions/1/intake → 201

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
  "id": 1,
  "status": "En espera",
  "damage": "Sin daños visibles",
  "photos": 0,
  "plate": "ABC-123"
}
```

## 11. POST /api/staff/attentions/1/status → 200

Petición:

```json
{
  "status": "En lavado"
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "En lavado",
  "version": 3,
  "message": "Se guardó correctamente"
}
```

## 12. POST /api/staff/attentions/1/status → 200

Petición:

```json
{
  "status": "En secado"
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "En secado",
  "version": 4,
  "message": "Se guardó correctamente"
}
```

## 13. POST /api/staff/attentions/1/status → 200

Petición:

```json
{
  "status": "Listo para recoger"
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "Listo para recoger",
  "version": 5,
  "message": "Se guardó correctamente"
}
```

## 14. POST /api/staff/payments → 201

Petición:

```json
{
  "id": 1,
  "received": 50
}
```

Respuesta:

```json
{
  "id": 1,
  "payment": "Pagado",
  "total": 50,
  "received": 50,
  "change": 0,
  "receiptStatus": "EMITIDA",
  "receipt": {
    "number": "B001-00000001",
    "date": "2026-12-15 10:00",
    "document": "DNI 45678912",
    "plate": "ABC-123",
    "vehicle": "Camioneta",
    "package": "Completo",
    "service": "Lavado Completo - Camioneta",
    "total": 50,
    "received": 50,
    "change": 0
  }
}
```

## 15. GET /api/staff/report?from=2026-12-15&to=2026-12-15 → 200

Respuesta:

```json
{
  "from": "2026-12-15",
  "to": "2026-12-15",
  "cutoff": "2026-12-15 10:00",
  "payments": 1,
  "totalCash": 50,
  "totalCommission": 7.5,
  "byPackage": {
    "Básico": 0,
    "Completo": 50
  },
  "byDay": [
    {
      "date": "2026-12-15",
      "attentions": 1,
      "total": 50
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Inactivo",
      "attentions": 0,
      "sales": 0,
      "commission": 0
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 1,
      "sales": 50,
      "commission": 7.5
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 0,
      "sales": 0,
      "commission": 0
    }
  ]
}
```

