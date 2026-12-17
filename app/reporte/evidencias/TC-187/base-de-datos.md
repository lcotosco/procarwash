# TC-187: estado final de la base

## reservations (4)

```json
[
  {
    "id": 1,
    "client_id": 1,
    "washer_id": 1,
    "date": "2026-12-10",
    "hour": 100,
    "starts_at": 1796907600000,
    "vehicle": "Sedán",
    "package": "Completo",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 2,
    "client_id": 1,
    "washer_id": 1,
    "date": "2026-12-10",
    "hour": 101,
    "starts_at": 1796911200000,
    "vehicle": "Sedán",
    "package": "Completo",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 3,
    "client_id": 1,
    "washer_id": 1,
    "date": "2026-12-10",
    "hour": 102,
    "starts_at": 1796913000000,
    "vehicle": "Sedán",
    "package": "Completo",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 4,
    "client_id": 1,
    "washer_id": 1,
    "date": "2026-12-10",
    "hour": 103,
    "starts_at": 1796914830000,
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

## payments (4)

```json
[
  {
    "id": 1,
    "reservation_id": 1,
    "washer_id": 1,
    "vehicle": "Sedán",
    "package": "Completo",
    "total": 3000,
    "received": 3000,
    "change": 0,
    "commission": 300,
    "paid_at": 1796907600000,
    "paid_date": "2026-12-10",
    "cashier_id": 1
  },
  {
    "id": 2,
    "reservation_id": 2,
    "washer_id": 1,
    "vehicle": "Sedán",
    "package": "Completo",
    "total": 4000,
    "received": 4000,
    "change": 0,
    "commission": 400,
    "paid_at": 1796911200000,
    "paid_date": "2026-12-10",
    "cashier_id": 1
  },
  {
    "id": 3,
    "reservation_id": 3,
    "washer_id": 1,
    "vehicle": "Sedán",
    "package": "Completo",
    "total": 2000,
    "received": 2000,
    "change": 0,
    "commission": 200,
    "paid_at": 1796913000000,
    "paid_date": "2026-12-10",
    "cashier_id": 1
  },
  {
    "id": 4,
    "reservation_id": 4,
    "washer_id": 1,
    "vehicle": "Sedán",
    "package": "Básico",
    "total": 1500,
    "received": 1500,
    "change": 0,
    "commission": 150,
    "paid_at": 1796914830000,
    "paid_date": "2026-12-10",
    "cashier_id": 1
  }
]
```

