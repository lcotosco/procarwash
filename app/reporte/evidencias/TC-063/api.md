# TC-063: llamadas a la API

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

## 6. POST /api/client/login → 200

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

## 7. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "70000000",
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
  "qr": "CW-950c37201983dcf1038cba3a-9ec627672a766a46"
}
```

## 9. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-950c37201983dcf1038cba3a-9ec627672a766a46"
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
  "hour": 10,
  "vehicle": "SUV",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-3aefdacbd556bb0adf13b30e-1c5278978c927daf"
}
```

## 16. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-3aefdacbd556bb0adf13b30e-1c5278978c927daf"
}
```

Respuesta:

```json
{
  "id": 2,
  "ticket": "***",
  "vehicle": "SUV",
  "package": "Básico",
  "date": "2026-12-15",
  "hour": 10
}
```

## 17. POST /api/staff/attentions/2/intake → 201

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
  "date": "2026-12-15",
  "hour": 11,
  "vehicle": "Camioneta",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 3,
  "qr": "CW-d3f160f4bbc43b6a1f10a14f-24a69a21aa2399fb"
}
```

## 23. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-d3f160f4bbc43b6a1f10a14f-24a69a21aa2399fb"
}
```

Respuesta:

```json
{
  "id": 3,
  "ticket": "***",
  "vehicle": "Camioneta",
  "package": "Básico",
  "date": "2026-12-15",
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

## 28. POST /api/client/login → 200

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

## 29. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Completo",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 4,
  "qr": "CW-62a7d498c5a501f9349367e6-8b5470d3f67b0a17"
}
```

## 30. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-62a7d498c5a501f9349367e6-8b5470d3f67b0a17"
}
```

Respuesta:

```json
{
  "id": 4,
  "ticket": "***",
  "vehicle": "Sedán",
  "package": "Completo",
  "date": "2026-12-15",
  "hour": 12
}
```

## 31. POST /api/staff/attentions/4/intake → 201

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

## 32. POST /api/staff/attentions/4/status → 200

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

## 33. POST /api/staff/attentions/4/status → 200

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

## 34. POST /api/staff/attentions/4/status → 200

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
  "hour": 15,
  "vehicle": "SUV",
  "package": "Completo",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 5,
  "qr": "CW-227450d06de6923d306c7e61-a252ce297f6a25e3"
}
```

## 37. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-227450d06de6923d306c7e61-a252ce297f6a25e3"
}
```

Respuesta:

```json
{
  "id": 5,
  "ticket": "***",
  "vehicle": "SUV",
  "package": "Completo",
  "date": "2026-12-15",
  "hour": 15
}
```

## 38. POST /api/staff/attentions/5/intake → 201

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

## 39. POST /api/staff/attentions/5/status → 200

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

## 40. POST /api/staff/attentions/5/status → 200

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

## 41. POST /api/staff/attentions/5/status → 200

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

## 42. POST /api/client/login → 200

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

## 43. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 16,
  "vehicle": "Camioneta",
  "package": "Completo",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 6,
  "qr": "CW-6af0d75054a0e0601942cbb0-d61c4acfd3004edb"
}
```

## 44. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-6af0d75054a0e0601942cbb0-d61c4acfd3004edb"
}
```

Respuesta:

```json
{
  "id": 6,
  "ticket": "***",
  "vehicle": "Camioneta",
  "package": "Completo",
  "date": "2026-12-15",
  "hour": 16
}
```

## 45. POST /api/staff/attentions/6/intake → 201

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

## 46. POST /api/staff/attentions/6/status → 200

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

## 47. POST /api/staff/attentions/6/status → 200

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

## 48. POST /api/staff/attentions/6/status → 200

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

