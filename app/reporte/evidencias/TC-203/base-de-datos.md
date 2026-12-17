# TC-203: estado final de la base

## reservations (1)

```json
[
  {
    "id": 1,
    "client_id": 1,
    "washer_id": 1,
    "date": "2026-12-10",
    "hour": 100,
    "starts_at": 1796911200000,
    "vehicle": "Sedán",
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

## payments (1)

```json
[
  {
    "id": 1,
    "reservation_id": 1,
    "washer_id": 1,
    "vehicle": "Sedán",
    "package": "Básico",
    "total": 1500,
    "received": 1500,
    "change": 0,
    "commission": 150,
    "paid_at": 1796911200000,
    "paid_date": "2026-12-10",
    "cashier_id": 1
  }
]
```

