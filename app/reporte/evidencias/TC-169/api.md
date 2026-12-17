# TC-169: llamadas a la API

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

## 6. POST /api/client/login → 200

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
  "id": 1,
  "qr": "CW-b84166b08a402fef96425450-efb685346335e051"
}
```

## 8. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-b84166b08a402fef96425450-efb685346335e051"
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

## 9. POST /api/staff/attentions/1/intake → 201

Petición:

```json
{
  "ticket": "***",
  "plate": "XYZ-789"
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "En espera",
  "damage": "Sin daños visibles",
  "photos": 0,
  "plate": "XYZ-789"
}
```

## 10. POST /api/staff/attentions/1/status → 200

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

## 11. POST /api/staff/attentions/1/status → 200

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

## 12. POST /api/client/reservations → 201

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
  "id": 2,
  "qr": "CW-176d9489bb062c77471afd1b-24aee6c14f3080b3"
}
```

## 13. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-176d9489bb062c77471afd1b-24aee6c14f3080b3"
}
```

Respuesta:

```json
{
  "id": 2,
  "ticket": "***",
  "vehicle": "Sedán",
  "package": "Básico",
  "date": "2026-12-15",
  "hour": 10
}
```

## 14. POST /api/staff/attentions/2/intake → 201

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

## 15. POST /api/staff/attentions/2/status → 200

Petición:

```json
{
  "status": "En lavado"
}
```

Respuesta:

```json
{
  "id": 2,
  "status": "En lavado",
  "version": 3,
  "message": "Se guardó correctamente"
}
```

## 16. POST /api/staff/attentions/2/status → 200

Petición:

```json
{
  "status": "En secado"
}
```

Respuesta:

```json
{
  "id": 2,
  "status": "En secado",
  "version": 4,
  "message": "Se guardó correctamente"
}
```

## 17. POST /api/staff/login → 200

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

## 18. POST /api/staff/attentions/2/status → 200

Petición:

```json
{
  "status": "Listo para recoger"
}
```

Respuesta:

```json
{
  "id": 2,
  "status": "Listo para recoger",
  "version": 5,
  "message": "Se guardó correctamente"
}
```

## 19. POST /api/staff/attentions/1/status → 200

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

## 20. GET /api/staff/cashier → 200

Respuesta:

```json
{
  "attentions": [
    {
      "id": 2,
      "date": "2026-12-15",
      "hour": 10,
      "vehicle": "Sedán",
      "package": "Básico",
      "plate": "ABC-123",
      "status": "Listo para recoger",
      "client": "Ana Pérez",
      "total": 15,
      "payment": "Pendiente",
      "unnotified": true
    },
    {
      "id": 1,
      "date": "2026-12-15",
      "hour": 11,
      "vehicle": "Sedán",
      "package": "Básico",
      "plate": "XYZ-789",
      "status": "Listo para recoger",
      "client": "Ana Pérez",
      "total": 15,
      "payment": "Pendiente",
      "unnotified": false
    }
  ]
}
```

## 21. POST /api/staff/payments → 201

Petición:

```json
{
  "id": 2,
  "received": 15
}
```

Respuesta:

```json
{
  "id": 1,
  "payment": "Pagado",
  "total": 15,
  "received": 15,
  "change": 0,
  "receiptStatus": "EMITIDA",
  "receipt": {
    "number": "B001-00000001",
    "date": "2026-12-14 08:00",
    "document": "DNI 45678912",
    "plate": "ABC-123",
    "vehicle": "Sedán",
    "package": "Básico",
    "service": "Lavado Básico - Sedán",
    "total": 15,
    "received": 15,
    "change": 0
  }
}
```

## 22. GET /api/staff/cashier → 200

Respuesta:

```json
{
  "attentions": [
    {
      "id": 1,
      "date": "2026-12-15",
      "hour": 11,
      "vehicle": "Sedán",
      "package": "Básico",
      "plate": "XYZ-789",
      "status": "Listo para recoger",
      "client": "Ana Pérez",
      "total": 15,
      "payment": "Pendiente",
      "unnotified": false
    }
  ]
}
```

