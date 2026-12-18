# TC-078: estado final de la base

## reservations (2)

```json
[
  {
    "id": 1,
    "client_id": 1,
    "washer_id": 2,
    "date": "2026-12-09",
    "hour": 9,
    "starts_at": 1796824800000,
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
    "hour": 12,
    "starts_at": 1796835600000,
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
    "reservation_id": 2,
    "status": "Listo para recoger",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
    "received_by": 5,
    "ticket_hash": "***",
    "version": 5,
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
    "washer_id": 2,
    "vehicle": "Sedán",
    "package": "Completo",
    "total": 3000,
    "received": 3000,
    "change": 0,
    "commission": 300,
    "paid_at": 1796824800000,
    "paid_date": "2026-12-09",
    "cashier_id": 1
  }
]
```

