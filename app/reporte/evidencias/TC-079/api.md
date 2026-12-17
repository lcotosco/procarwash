# TC-079: llamadas a la API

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

## 6. GET /api/staff/report?from=2026-12-08&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-12-08",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 2,
  "totalCash": 55,
  "totalCommission": 6.75,
  "byPackage": {
    "Básico": 25,
    "Completo": 30
  },
  "byDay": [
    {
      "date": "2026-12-08",
      "attentions": 1,
      "total": 30
    },
    {
      "date": "2026-12-09",
      "attentions": 1,
      "total": 25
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
      "status": "Inactivo",
      "attentions": 1,
      "sales": 25,
      "commission": 3.75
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

