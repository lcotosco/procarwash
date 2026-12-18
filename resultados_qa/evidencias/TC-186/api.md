# TC-186: llamadas a la API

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

## 8. GET /api/staff/report?from=2026-12-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-12-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 4,
  "totalCash": 115,
  "totalCommission": 14.4,
  "byPackage": {
    "Básico": 35,
    "Completo": 80
  },
  "byDay": [
    {
      "date": "2026-12-09",
      "attentions": 4,
      "total": 115
    }
  ],
  "byWasher": [
    {
      "id": 1,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 3,
      "sales": 95,
      "commission": 12
    },
    {
      "id": 2,
      "name": "Luis Rojas",
      "status": "Inactivo",
      "attentions": 1,
      "sales": 20,
      "commission": 2.4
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

