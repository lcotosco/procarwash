# TC-108: llamadas a la API

## 1. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40000001",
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
  "username": "40000002",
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

## 3. POST /api/staff/login → 200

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

## 4. POST /api/staff/login → 200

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

## 5. POST /api/staff/login → 200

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
  "names": "Mario",
  "role": "Lavador",
  "mustChangePassword": false
}
```

## 7. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200006",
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

## 8. POST /api/client/login → 200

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

## 9. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-bb018ced0df6b1c27d43d632-2453d1656f7ab679"
}
```

## 10. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-bb018ced0df6b1c27d43d632-2453d1656f7ab679"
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

## 13. POST /api/client/login → 200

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

## 14. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 5
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-e91762af31391a3e0fbf5510-c3ec7924120901eb"
}
```

## 15. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-e91762af31391a3e0fbf5510-c3ec7924120901eb"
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

## 19. POST /api/client/login → 200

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

## 20. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 4
}
```

Respuesta:

```json
{
  "id": 3,
  "qr": "CW-e2e1a2175f3438982b114f2b-41205e5c565574ab"
}
```

## 21. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-e2e1a2175f3438982b114f2b-41205e5c565574ab"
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

## 22. POST /api/staff/attentions/3/intake → 201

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

## 23. POST /api/client/login → 200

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

## 24. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 6
}
```

Respuesta:

```json
{
  "id": 4,
  "qr": "CW-625a6122a77f65a44f2d687a-e326be815dc74947"
}
```

## 25. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-625a6122a77f65a44f2d687a-e326be815dc74947"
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

## 26. POST /api/staff/attentions/4/intake → 201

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

## 27. POST /api/staff/attentions/4/status → 200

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

## 28. POST /api/staff/attentions/4/status → 200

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

## 29. POST /api/staff/attentions/4/status → 200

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

## 30. POST /api/client/login → 200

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
  "pushEnabled": true
}
```

## 31. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 5,
  "qr": "CW-ba293a1013bb548860a94bae-f4cc307c28835267"
}
```

## 32. POST /api/staff/users/3/deactivate → 409

Respuesta:

```json
{
  "code": "WASHER_BUSY",
  "message": "Lavador con asignación en curso y/o pendiente"
}
```

## 33. GET /api/staff/my-attentions → 200

Respuesta:

```json
{
  "attentions": [
    {
      "id": 1,
      "date": "2026-12-15",
      "hour": 9,
      "vehicle": "Sedán",
      "package": "Básico",
      "plate": "ABC-123",
      "status": "En lavado",
      "version": 3
    }
  ]
}
```

## 34. POST /api/staff/users/5/deactivate → 409

Respuesta:

```json
{
  "code": "WASHER_BUSY",
  "message": "Lavador con asignación en curso y/o pendiente"
}
```

## 35. GET /api/staff/my-attentions → 200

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
      "status": "En secado",
      "version": 4
    }
  ]
}
```

## 36. POST /api/staff/users/4/deactivate → 409

Respuesta:

```json
{
  "code": "WASHER_BUSY",
  "message": "Lavador con asignación en curso y/o pendiente"
}
```

## 37. GET /api/staff/my-attentions → 200

Respuesta:

```json
{
  "attentions": [
    {
      "id": 3,
      "date": "2026-12-15",
      "hour": 11,
      "vehicle": "Sedán",
      "package": "Básico",
      "plate": "ABC-123",
      "status": "En espera",
      "version": 2
    }
  ]
}
```

## 38. POST /api/staff/users/6/deactivate → 200

Respuesta:

```json
{
  "id": 6,
  "status": "Inactivo",
  "reservations": []
}
```

