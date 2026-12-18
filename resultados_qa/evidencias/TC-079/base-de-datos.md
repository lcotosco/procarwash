# TC-079: estado final de la base

## reservations (2)

```json
[
  {
    "id": 1,
    "client_id": 1,
    "washer_id": 2,
    "date": "2026-12-08",
    "hour": 10,
    "starts_at": 1796742000000,
    "vehicle": "Sedán",
    "package": "Completo",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 2,
    "client_id": 1,
    "washer_id": 3,
    "date": "2026-12-09",
    "hour": 10,
    "starts_at": 1796828400000,
    "vehicle": "Camioneta",
    "package": "Básico",
    "status": "atendida",
    "reverted_until": null
  }
]
```

## attentions (0)

```json
[]
```

## payments (2)

```json
[
  {
    "id": 1,
    "reservation_id": 1,
    "washer_id": 2,
    "vehicle": "Sedán",
    "package": "Completo",
    "total": 3000,
    "received": 3000,
    "change": 0,
    "commission": 300,
    "paid_at": 1796742000000,
    "paid_date": "2026-12-08",
    "cashier_id": 1
  },
  {
    "id": 2,
    "reservation_id": 2,
    "washer_id": 3,
    "vehicle": "Camioneta",
    "package": "Básico",
    "total": 2500,
    "received": 2500,
    "change": 0,
    "commission": 375,
    "paid_at": 1796828400000,
    "paid_date": "2026-12-09",
    "cashier_id": 1
  }
]
```

