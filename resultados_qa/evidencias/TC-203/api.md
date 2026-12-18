# TC-203: llamadas a la API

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

## 8. GET /api/staff/report?from=2026-12-10&to=2026-12-10 → 200

Respuesta:

```json
{
  "from": "2026-12-10",
  "to": "2026-12-10",
  "cutoff": "2026-12-10 12:00",
  "payments": 1,
  "totalCash": 15,
  "totalCommission": 1.5,
  "byPackage": {
    "Básico": 15,
    "Completo": 0
  },
  "byDay": [
    {
      "date": "2026-12-10",
      "attentions": 1,
      "total": 15
    }
  ],
  "byWasher": [
    {
      "id": 1,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 1,
      "sales": 15,
      "commission": 1.5
    },
    {
      "id": 2,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 0,
      "sales": 0,
      "commission": 0
    },
    {
      "id": 3,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 0,
      "sales": 0,
      "commission": 0
    }
  ]
}
```

## 9. GET /api/staff/report?from=2026-12-10&to=2026-12-11 → 422

Respuesta:

```json
{
  "code": "FUTURE_DATE",
  "message": "No se admiten fechas futuras"
}
```

