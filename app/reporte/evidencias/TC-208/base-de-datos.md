# TC-208: estado final de la base

## reservations (1)

```json
[
  {
    "id": 1,
    "client_id": 2,
    "washer_id": 1,
    "date": "2026-12-15",
    "hour": 10,
    "starts_at": 1797346800000,
    "vehicle": "Camioneta",
    "package": "Básico",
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
    "plate": "XYZ-789",
    "note": "",
    "no_damage": 1,
    "received_by": 4,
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
    "vehicle": "Camioneta",
    "package": "Básico",
    "total": 2500,
    "received": 3000,
    "change": 500,
    "commission": 375,
    "paid_at": 1797253200000,
    "paid_date": "2026-12-14",
    "cashier_id": 5
  }
]
```

