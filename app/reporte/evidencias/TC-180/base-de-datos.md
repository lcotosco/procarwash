# TC-180: estado final de la base

## reservations (2)

```json
[
  {
    "id": 1,
    "client_id": 1,
    "washer_id": 1,
    "date": "2026-12-15",
    "hour": 10,
    "starts_at": 1797346800000,
    "vehicle": "Sedán",
    "package": "Básico",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 2,
    "client_id": 2,
    "washer_id": 2,
    "date": "2026-12-15",
    "hour": 11,
    "starts_at": 1797350400000,
    "vehicle": "Sedán",
    "package": "Completo",
    "status": "atendida",
    "reverted_until": null
  }
]
```

## attentions (2)

```json
[
  {
    "reservation_id": 1,
    "status": "Cerrado",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
    "received_by": 4,
    "ticket_hash": "***",
    "version": 6,
    "notice": null,
    "notice_round": 0
  },
  {
    "reservation_id": 2,
    "status": "Cerrado",
    "plate": "ABC-123",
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

## payments (2)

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
    "paid_at": 1797253200000,
    "paid_date": "2026-12-14",
    "cashier_id": 5
  },
  {
    "id": 2,
    "reservation_id": 2,
    "washer_id": 2,
    "vehicle": "Sedán",
    "package": "Completo",
    "total": 3000,
    "received": 3000,
    "change": 0,
    "commission": 300,
    "paid_at": 1797253200000,
    "paid_date": "2026-12-14",
    "cashier_id": 7
  }
]
```

