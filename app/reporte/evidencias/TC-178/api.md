# TC-178: llamadas a la API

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

## 8. POST /api/client/login → 200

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

## 9. POST /api/client/reservations → 201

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
  "qr": "CW-06f1efed1210e58c30e3b68f-bf21404c78644509"
}
```

## 10. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-06f1efed1210e58c30e3b68f-bf21404c78644509"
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

## 11. POST /api/staff/attentions/1/intake → 201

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

## 12. POST /api/staff/attentions/1/status → 200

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

## 13. POST /api/staff/attentions/1/status → 200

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

## 14. POST /api/staff/attentions/1/status → 200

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

## 15. POST /api/client/reservations → 201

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
  "qr": "CW-cff240f1e559dcb44e3b1ddd-e1b1b8f2154ef75c"
}
```

## 16. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-cff240f1e559dcb44e3b1ddd-e1b1b8f2154ef75c"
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
  "hour": 11
}
```

## 17. POST /api/staff/attentions/2/intake → 201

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
  "id": 2,
  "status": "En espera",
  "damage": "Sin daños visibles",
  "photos": 0,
  "plate": "XYZ-789"
}
```

## 18. POST /api/staff/attentions/2/status → 200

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

## 19. POST /api/staff/attentions/2/status → 200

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

## 20. POST /api/staff/attentions/2/status → 200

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

## 21. GET /api/staff/cashier?plate=ABC-123&hour=10 → 200

Respuesta:

```json
{
  "attentions": [
    {
      "id": 1,
      "date": "2026-12-15",
      "hour": 10,
      "vehicle": "Sedán",
      "package": "Básico",
      "plate": "ABC-123",
      "status": "Listo para recoger",
      "client": "Ana Pérez",
      "total": 15,
      "payment": "Pendiente",
      "unnotified": false
    }
  ]
}
```

## 22. GET /api/staff/cashier?plate=XYZ-789&hour=10 → 200

Respuesta:

```json
{
  "attentions": []
}
```

## 23. GET /api/staff/cashier?plate=xyz-789 → 200

Respuesta:

```json
{
  "attentions": [
    {
      "id": 2,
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

