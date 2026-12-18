# TC-101: estado final de la base

## reservations (1)

```json
[
  {
    "id": 1,
    "client_id": 1,
    "washer_id": 3,
    "date": "2026-12-15",
    "hour": 10,
    "starts_at": 1797346800000,
    "vehicle": "Camioneta",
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
    "received_by": 5,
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
    "washer_id": 3,
    "vehicle": "Camioneta",
    "package": "Completo",
    "total": 5000,
    "received": 5000,
    "change": 0,
    "commission": 750,
    "paid_at": 1797346800000,
    "paid_date": "2026-12-15",
    "cashier_id": 1
  }
]
```

