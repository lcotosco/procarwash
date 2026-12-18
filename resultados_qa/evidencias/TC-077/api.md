# TC-077: llamadas a la API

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
  "date": "2026-12-09",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-12b4e0aef7312e23a8eb853b-19053ca41b40d51e"
}
```

## 8. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-12b4e0aef7312e23a8eb853b-19053ca41b40d51e"
}
```

Respuesta:

```json
{
  "id": 1,
  "ticket": "***",
  "vehicle": "Sedán",
  "package": "Básico",
  "date": "2026-12-09",
  "hour": 9
}
```

## 9. POST /api/staff/attentions/1/intake → 201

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

## 12. POST /api/staff/attentions/1/status → 200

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

## 13. POST /api/staff/payments → 201

Petición:

```json
{
  "id": 1,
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
    "date": "2026-12-09 05:00",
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

## 14. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-09",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Completo",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-78ebad2157c23e288a577d55-87cc4fb1a26c1441"
}
```

## 15. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-78ebad2157c23e288a577d55-87cc4fb1a26c1441"
}
```

Respuesta:

```json
{
  "id": 2,
  "ticket": "***",
  "vehicle": "Sedán",
  "package": "Completo",
  "date": "2026-12-09",
  "hour": 10
}
```

## 16. POST /api/staff/attentions/2/intake → 201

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

## 17. POST /api/staff/attentions/2/status → 200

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

## 18. POST /api/staff/attentions/2/status → 200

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

## 19. POST /api/staff/attentions/2/status → 200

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

## 20. POST /api/staff/payments → 201

Petición:

```json
{
  "id": 2,
  "received": 30
}
```

Respuesta:

```json
{
  "id": 2,
  "payment": "Pagado",
  "total": 30,
  "received": 30,
  "change": 0,
  "receiptStatus": "EMITIDA",
  "receipt": {
    "number": "B001-00000002",
    "date": "2026-12-09 05:00",
    "document": "DNI 45678912",
    "plate": "ABC-123",
    "vehicle": "Sedán",
    "package": "Completo",
    "service": "Lavado Completo - Sedán",
    "total": 30,
    "received": 30,
    "change": 0
  }
}
```

## 21. POST /api/client/login → 200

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

## 22. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-09",
  "hour": 11,
  "vehicle": "SUV",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 3,
  "qr": "CW-67053ac89710151e73d4899a-63881c72eb17f95d"
}
```

## 23. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-67053ac89710151e73d4899a-63881c72eb17f95d"
}
```

Respuesta:

```json
{
  "id": 3,
  "ticket": "***",
  "vehicle": "SUV",
  "package": "Básico",
  "date": "2026-12-09",
  "hour": 11
}
```

## 24. POST /api/staff/attentions/3/intake → 201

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
  "id": 3,
  "status": "En espera",
  "damage": "Sin daños visibles",
  "photos": 0,
  "plate": "ABC-123"
}
```

## 25. POST /api/staff/attentions/3/status → 200

Petición:

```json
{
  "status": "En lavado"
}
```

Respuesta:

```json
{
  "id": 3,
  "status": "En lavado",
  "version": 3,
  "message": "Se guardó correctamente"
}
```

## 26. POST /api/staff/attentions/3/status → 200

Petición:

```json
{
  "status": "En secado"
}
```

Respuesta:

```json
{
  "id": 3,
  "status": "En secado",
  "version": 4,
  "message": "Se guardó correctamente"
}
```

## 27. POST /api/staff/attentions/3/status → 200

Petición:

```json
{
  "status": "Listo para recoger"
}
```

Respuesta:

```json
{
  "id": 3,
  "status": "Listo para recoger",
  "version": 5,
  "message": "Se guardó correctamente"
}
```

## 28. POST /api/staff/payments → 201

Petición:

```json
{
  "id": 3,
  "received": 20
}
```

Respuesta:

```json
{
  "id": 3,
  "payment": "Pagado",
  "total": 20,
  "received": 20,
  "change": 0,
  "receiptStatus": "EMITIDA",
  "receipt": {
    "number": "B001-00000003",
    "date": "2026-12-09 05:00",
    "document": "DNI 70000002",
    "plate": "ABC-123",
    "vehicle": "SUV",
    "package": "Básico",
    "service": "Lavado Básico - SUV",
    "total": 20,
    "received": 20,
    "change": 0
  }
}
```

## 29. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "70000003",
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

## 30. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-09",
  "hour": 12,
  "vehicle": "SUV",
  "package": "Completo",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 4,
  "qr": "CW-ed709631e7debab1842cc8a4-d50451df6f3f6f56"
}
```

## 31. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-ed709631e7debab1842cc8a4-d50451df6f3f6f56"
}
```

Respuesta:

```json
{
  "id": 4,
  "ticket": "***",
  "vehicle": "SUV",
  "package": "Completo",
  "date": "2026-12-09",
  "hour": 12
}
```

## 32. POST /api/staff/attentions/4/intake → 201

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
  "id": 4,
  "status": "En espera",
  "damage": "Sin daños visibles",
  "photos": 0,
  "plate": "ABC-123"
}
```

## 33. POST /api/staff/attentions/4/status → 200

Petición:

```json
{
  "status": "En lavado"
}
```

Respuesta:

```json
{
  "id": 4,
  "status": "En lavado",
  "version": 3,
  "message": "Se guardó correctamente"
}
```

## 34. POST /api/staff/attentions/4/status → 200

Petición:

```json
{
  "status": "En secado"
}
```

Respuesta:

```json
{
  "id": 4,
  "status": "En secado",
  "version": 4,
  "message": "Se guardó correctamente"
}
```

## 35. POST /api/staff/attentions/4/status → 200

Petición:

```json
{
  "status": "Listo para recoger"
}
```

Respuesta:

```json
{
  "id": 4,
  "status": "Listo para recoger",
  "version": 5,
  "message": "Se guardó correctamente"
}
```

## 36. POST /api/staff/payments → 201

Petición:

```json
{
  "id": 4,
  "received": 40
}
```

Respuesta:

```json
{
  "id": 4,
  "payment": "Pagado",
  "total": 40,
  "received": 40,
  "change": 0,
  "receiptStatus": "EMITIDA",
  "receipt": {
    "number": "B001-00000004",
    "date": "2026-12-09 05:00",
    "document": "DNI 70000003",
    "plate": "ABC-123",
    "vehicle": "SUV",
    "package": "Completo",
    "service": "Lavado Completo - SUV",
    "total": 40,
    "received": 40,
    "change": 0
  }
}
```

## 37. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "70000004",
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

## 38. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-09",
  "hour": 15,
  "vehicle": "Camioneta",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 5,
  "qr": "CW-1136497e413a4e0efc5f2b38-5636accf0394785c"
}
```

## 39. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-1136497e413a4e0efc5f2b38-5636accf0394785c"
}
```

Respuesta:

```json
{
  "id": 5,
  "ticket": "***",
  "vehicle": "Camioneta",
  "package": "Básico",
  "date": "2026-12-09",
  "hour": 15
}
```

## 40. POST /api/staff/attentions/5/intake → 201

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
  "id": 5,
  "status": "En espera",
  "damage": "Sin daños visibles",
  "photos": 0,
  "plate": "ABC-123"
}
```

## 41. POST /api/staff/attentions/5/status → 200

Petición:

```json
{
  "status": "En lavado"
}
```

Respuesta:

```json
{
  "id": 5,
  "status": "En lavado",
  "version": 3,
  "message": "Se guardó correctamente"
}
```

## 42. POST /api/staff/attentions/5/status → 200

Petición:

```json
{
  "status": "En secado"
}
```

Respuesta:

```json
{
  "id": 5,
  "status": "En secado",
  "version": 4,
  "message": "Se guardó correctamente"
}
```

## 43. POST /api/staff/attentions/5/status → 200

Petición:

```json
{
  "status": "Listo para recoger"
}
```

Respuesta:

```json
{
  "id": 5,
  "status": "Listo para recoger",
  "version": 5,
  "message": "Se guardó correctamente"
}
```

## 44. POST /api/staff/payments → 201

Petición:

```json
{
  "id": 5,
  "received": 25
}
```

Respuesta:

```json
{
  "id": 5,
  "payment": "Pagado",
  "total": 25,
  "received": 25,
  "change": 0,
  "receiptStatus": "EMITIDA",
  "receipt": {
    "number": "B001-00000005",
    "date": "2026-12-09 05:00",
    "document": "DNI 70000004",
    "plate": "ABC-123",
    "vehicle": "Camioneta",
    "package": "Básico",
    "service": "Lavado Básico - Camioneta",
    "total": 25,
    "received": 25,
    "change": 0
  }
}
```

## 45. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "70000005",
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

## 46. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-09",
  "hour": 16,
  "vehicle": "Camioneta",
  "package": "Completo",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 6,
  "qr": "CW-0c39258708f267cdbc23ff36-0b6fe49afeed5441"
}
```

## 47. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-0c39258708f267cdbc23ff36-0b6fe49afeed5441"
}
```

Respuesta:

```json
{
  "id": 6,
  "ticket": "***",
  "vehicle": "Camioneta",
  "package": "Completo",
  "date": "2026-12-09",
  "hour": 16
}
```

## 48. POST /api/staff/attentions/6/intake → 201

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
  "id": 6,
  "status": "En espera",
  "damage": "Sin daños visibles",
  "photos": 0,
  "plate": "ABC-123"
}
```

## 49. POST /api/staff/attentions/6/status → 200

Petición:

```json
{
  "status": "En lavado"
}
```

Respuesta:

```json
{
  "id": 6,
  "status": "En lavado",
  "version": 3,
  "message": "Se guardó correctamente"
}
```

## 50. POST /api/staff/attentions/6/status → 200

Petición:

```json
{
  "status": "En secado"
}
```

Respuesta:

```json
{
  "id": 6,
  "status": "En secado",
  "version": 4,
  "message": "Se guardó correctamente"
}
```

## 51. POST /api/staff/attentions/6/status → 200

Petición:

```json
{
  "status": "Listo para recoger"
}
```

Respuesta:

```json
{
  "id": 6,
  "status": "Listo para recoger",
  "version": 5,
  "message": "Se guardó correctamente"
}
```

## 52. POST /api/staff/payments → 201

Petición:

```json
{
  "id": 6,
  "received": 50
}
```

Respuesta:

```json
{
  "id": 6,
  "payment": "Pagado",
  "total": 50,
  "received": 50,
  "change": 0,
  "receiptStatus": "EMITIDA",
  "receipt": {
    "number": "B001-00000006",
    "date": "2026-12-09 05:00",
    "document": "DNI 70000005",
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

## 53. GET /api/staff/report?from=2026-12-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-12-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-09 05:00",
  "payments": 6,
  "totalCash": 180,
  "totalCommission": 22.95,
  "byPackage": {
    "Básico": 60,
    "Completo": 120
  },
  "byDay": [
    {
      "date": "2026-12-09",
      "attentions": 6,
      "total": 180
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 6,
      "sales": 180,
      "commission": 22.95
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 0,
      "sales": 0,
      "commission": 0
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

