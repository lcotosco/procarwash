# TC-058: estado final de la base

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
    "vehicle": "Sedán",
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
    "status": "En espera",
    "plate": "ABC-123",
    "note": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    "no_damage": 0,
    "received_by": 4,
    "ticket_hash": "***",
    "version": 2,
    "notice": null,
    "notice_round": 0
  }
]
```

## payments (0)

```json
[]
```

