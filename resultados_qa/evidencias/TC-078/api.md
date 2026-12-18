# TC-078: llamadas a la API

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
  "hour": 12,
  "vehicle": "Camioneta",
  "package": "Completo",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-3c1a40fc28706bc97b8a1928-77409e931470e3cf"
}
```

## 8. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-3c1a40fc28706bc97b8a1928-77409e931470e3cf"
}
```

Respuesta:

```json
{
  "id": 2,
  "ticket": "***",
  "vehicle": "Camioneta",
  "package": "Completo",
  "date": "2026-12-09",
  "hour": 12
}
```

## 9. POST /api/staff/attentions/2/intake → 201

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

## 10. POST /api/staff/attentions/2/status → 200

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

## 11. POST /api/staff/attentions/2/status → 200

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

## 12. POST /api/staff/attentions/2/status → 200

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

## 13. GET /api/staff/report?from=2026-12-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-12-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-09 23:00",
  "payments": 1,
  "totalCash": 30,
  "totalCommission": 3,
  "byPackage": {
    "Básico": 0,
    "Completo": 30
  },
  "byDay": [
    {
      "date": "2026-12-09",
      "attentions": 1,
      "total": 30
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 1,
      "sales": 30,
      "commission": 3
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

