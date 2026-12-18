# TC-080: llamadas a la API

Se muestran 200 de 1005 llamadas.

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

## 6. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 7. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 8. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 9. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 10. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 11. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 12. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 13. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 14. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 15. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 16. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 17. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 18. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 19. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 20. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 21. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 22. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 23. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 24. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 25. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 26. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 27. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 28. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 29. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 30. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 31. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 32. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 33. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 34. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 35. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 36. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 37. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 38. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 39. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 40. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 41. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 42. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 43. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 44. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 45. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 46. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 47. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 48. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 49. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 50. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 51. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 52. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 53. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 54. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 55. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 56. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 57. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 58. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 59. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 60. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 61. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 62. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 63. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 64. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 65. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 66. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 67. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 68. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 69. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 70. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 71. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 72. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 73. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 74. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 75. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 76. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 77. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 78. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 79. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 80. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 81. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 82. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 83. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 84. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 85. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 86. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 87. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 88. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 89. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 90. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 91. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 92. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 93. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 94. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 95. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 96. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 97. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 98. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 99. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 100. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 101. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 102. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 103. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 104. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 105. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 106. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 107. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 108. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 109. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 110. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 111. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 112. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 113. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 114. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 115. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 116. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 117. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 118. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 119. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 120. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 121. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 122. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 123. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 124. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 125. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 126. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 127. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 128. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 129. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 130. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 131. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 132. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 133. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 134. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 135. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 136. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 137. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 138. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 139. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 140. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 141. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 142. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 143. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 144. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 145. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 146. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 147. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 148. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 149. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 150. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 151. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 152. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 153. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 154. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 155. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 156. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 157. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 158. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 159. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 160. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 161. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 162. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 163. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 164. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 165. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 166. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 167. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 168. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 169. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 170. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 171. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 172. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 173. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 174. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 175. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 176. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 177. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 178. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 179. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 180. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 181. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 182. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 183. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 184. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 185. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 186. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 187. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 188. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 189. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 190. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 191. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 192. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 193. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 194. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 195. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 196. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 197. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 198. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 199. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

## 200. GET /api/staff/report?from=2026-11-09&to=2026-12-09 → 200

Respuesta:

```json
{
  "from": "2026-11-09",
  "to": "2026-12-09",
  "cutoff": "2026-12-10 08:00",
  "payments": 650,
  "totalCash": 19500,
  "totalCommission": 1950,
  "byPackage": {
    "Básico": 0,
    "Completo": 19500
  },
  "byDay": [
    {
      "date": "2026-11-09",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-10",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-11",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-12",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-13",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-14",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-15",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-16",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-17",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-18",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-19",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-20",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-21",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-22",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-23",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-24",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-25",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-26",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-27",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-28",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-29",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-11-30",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-01",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-02",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-03",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-04",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-05",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-06",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-07",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-08",
      "attentions": 21,
      "total": 630
    },
    {
      "date": "2026-12-09",
      "attentions": 20,
      "total": 600
    }
  ],
  "byWasher": [
    {
      "id": 2,
      "name": "Juan Quispe",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 3,
      "name": "Luis Rojas",
      "status": "Activo",
      "attentions": 217,
      "sales": 6510,
      "commission": 651
    },
    {
      "id": 4,
      "name": "Pedro Díaz",
      "status": "Activo",
      "attentions": 216,
      "sales": 6480,
      "commission": 648
    }
  ]
}
```

