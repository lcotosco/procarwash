# TC-175: llamadas a la API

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

## 7. POST /api/client/reservations → 201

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
  "qr": "CW-fa239afb5e705ef3d14daf6f-e390456c051608a0"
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
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-fc628971feb0a4c0951e47d3-1bac28b8c0c98545"
}
```

## 10. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "71234568",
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

## 11. POST /api/client/reservations → 201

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
  "id": 3,
  "qr": "CW-6bb6f0dba037c4fcc22cf18a-0233cb09970913bf"
}
```

## 12. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "71234569",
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

## 13. POST /api/client/reservations → 201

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
  "id": 4,
  "qr": "CW-d8208393bec2fbef8ae10a55-91692fbb1fe3944f"
}
```

## 14. GET /api/staff/reservations/search?doc=45678912 → 200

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
    }
  ]
}
```

## 15. POST /api/staff/scan → 422

Petición:

```json
{
  "reservationId": 1
}
```

Respuesta:

```json
{
  "code": "QR_OUT_OF_WINDOW",
  "message": "QR fuera del horario de atención"
}
```

## 16. GET /api/staff/reservations/search?doc=71234567 → 200

Respuesta:

```json
{
  "reservations": [
    {
      "id": 2,
      "date": "2026-12-15",
      "hour": 11,
      "vehicle": "Sedán",
      "package": "Básico",
      "washer": "Juan Quispe"
    }
  ]
}
```

## 17. POST /api/staff/scan → 200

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
  "vehicle": "Sedán",
  "package": "Básico",
  "date": "2026-12-15",
  "hour": 11
}
```

## 18. POST /api/staff/attentions/2/intake → 201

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

## 19. GET /api/staff/reservations/search?doc=71234568 → 200

Respuesta:

```json
{
  "reservations": [
    {
      "id": 3,
      "date": "2026-12-15",
      "hour": 12,
      "vehicle": "Sedán",
      "package": "Básico",
      "washer": "Juan Quispe"
    }
  ]
}
```

## 20. POST /api/staff/scan → 200

Petición:

```json
{
  "reservationId": 3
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
  "hour": 12
}
```

## 21. POST /api/staff/attentions/3/intake → 201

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

## 22. GET /api/staff/reservations/search?doc=71234569 → 200

Respuesta:

```json
{
  "reservations": [
    {
      "id": 4,
      "date": "2026-12-15",
      "hour": 15,
      "vehicle": "Sedán",
      "package": "Básico",
      "washer": "Juan Quispe"
    }
  ]
}
```

## 23. POST /api/staff/scan → 422

Petición:

```json
{
  "reservationId": 4
}
```

Respuesta:

```json
{
  "code": "QR_OUT_OF_WINDOW",
  "message": "QR fuera del horario de atención"
}
```

