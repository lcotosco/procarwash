# TC-100: estado final de la base

## reservations (1)

```json
[
  {
    "id": 1,
    "client_id": 1,
    "washer_id": 1,
    "date": "2026-12-15",
    "hour": 10,
    "starts_at": 1797346800000,
    "vehicle": "SUV",
    "package": "Completo",
    "status": "atendida",
    "reverted_until": null
  }
]
```

## attentions (1)

```json
[
  {
    "reservation_id": 1,
    "status": "Cerrado",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
    "received_by": 2,
    "ticket_hash": "***",
    "version": 6,
    "notice": null,
    "notice_round": 0
  }
]
```

## payments (1)

```json
[
  {
    "id": 1,
    "reservation_id": 1,
    "washer_id": 1,
    "vehicle": "SUV",
    "package": "Completo",
    "total": 4000,
    "received": 5000,
    "change": 1000,
    "commission": 480,
    "paid_at": 1797346500000,
    "paid_date": "2026-12-15",
    "cashier_id": 3
  }
]
```

