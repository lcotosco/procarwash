# TC-044: llamadas a la API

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
  "names": "Cajero",
  "role": "Cajero",
  "mustChangePassword": false
}
```

## 7. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-c283c750d9cd624016fe33e3-079bb8bc67f17d3a"
}
```

## 8. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-c283c750d9cd624016fe33e3-079bb8bc67f17d3a"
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

## 10. POST /api/client/reservations → 201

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
  "qr": "CW-8ecd479eb54a453b98515576-674879216d7526f1"
}
```

## 11. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-8ecd479eb54a453b98515576-674879216d7526f1"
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

## 13. POST /api/staff/attentions/2/status → 200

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

## 14. POST /api/client/login → 200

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

## 15. POST /api/client/reservations → 201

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
  "id": 3,
  "qr": "CW-b444c7795a7dd3060546a364-9cd8be49623b844b"
}
```

## 16. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-b444c7795a7dd3060546a364-9cd8be49623b844b"
}
```

Respuesta:

```json
{
  "id": 3,
  "ticket": "***",
  "vehicle": "Sedán",
  "package": "Básico",
  "date": "2026-12-15",
  "hour": 11
}
```

## 17. POST /api/staff/attentions/3/intake → 201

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

## 18. POST /api/staff/attentions/3/status → 200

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

## 19. POST /api/staff/attentions/3/status → 200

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

## 20. POST /api/client/login → 200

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

## 21. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 4,
  "qr": "CW-689cfa37d237c112e21d41cc-9ad28fec2b2ebe25"
}
```

## 22. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-689cfa37d237c112e21d41cc-9ad28fec2b2ebe25"
}
```

Respuesta:

```json
{
  "id": 4,
  "ticket": "***",
  "vehicle": "Sedán",
  "package": "Básico",
  "date": "2026-12-15",
  "hour": 12
}
```

## 23. POST /api/staff/attentions/4/intake → 201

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

## 24. POST /api/staff/attentions/4/status → 200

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

## 25. POST /api/staff/attentions/4/status → 200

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

## 26. POST /api/staff/attentions/4/status → 200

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

## 27. POST /api/client/login → 200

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

## 28. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 5,
  "qr": "CW-d786b9af5bd146788d83e0a3-f68f4c856a750e63"
}
```

## 29. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-d786b9af5bd146788d83e0a3-f68f4c856a750e63"
}
```

Respuesta:

```json
{
  "id": 5,
  "ticket": "***",
  "vehicle": "Sedán",
  "package": "Básico",
  "date": "2026-12-15",
  "hour": 15
}
```

## 30. POST /api/staff/attentions/5/intake → 201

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

## 31. POST /api/staff/attentions/5/status → 200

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

## 32. POST /api/staff/attentions/5/status → 200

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

## 33. POST /api/staff/attentions/5/status → 200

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

## 34. POST /api/staff/payments → 201

Petición:

```json
{
  "id": 5,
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
    "document": "DNI 70000003",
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

## 35. POST /api/client/login → 200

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

## 36. POST /api/client/reservations → 201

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
  "id": 6,
  "qr": "CW-1da19c7a58395c8944b3f821-15166724c5503d1b"
}
```

## 37. POST /api/staff/attentions/1/status → 409

Petición:

```json
{
  "status": "En secado"
}
```

Respuesta:

```json
{
  "code": "INVALID_TRANSITION",
  "message": "Los estados son secuenciales"
}
```

## 38. POST /api/staff/attentions/2/status → 409

Petición:

```json
{
  "status": "Listo para recoger"
}
```

Respuesta:

```json
{
  "code": "INVALID_TRANSITION",
  "message": "Los estados son secuenciales"
}
```

## 39. POST /api/staff/attentions/3/status → 409

Petición:

```json
{
  "status": "En lavado"
}
```

Respuesta:

```json
{
  "code": "INVALID_TRANSITION",
  "message": "Los estados son secuenciales"
}
```

## 40. POST /api/staff/attentions/4/status → 403

Petición:

```json
{
  "status": "Cerrado"
}
```

Respuesta:

```json
{
  "code": "CLOSE_ONLY_BY_PAYMENT",
  "message": "La atención se cierra al confirmar el pago"
}
```

