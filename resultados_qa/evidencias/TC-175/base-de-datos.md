# TC-175: estado final de la base

## reservations (4)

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
    "status": "no_asistio",
    "reverted_until": null
  },
  {
    "id": 2,
    "client_id": 2,
    "washer_id": 1,
    "date": "2026-12-15",
    "hour": 11,
    "starts_at": 1797350400000,
    "vehicle": "Sedán",
    "package": "Básico",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 3,
    "client_id": 3,
    "washer_id": 1,
    "date": "2026-12-15",
    "hour": 12,
    "starts_at": 1797354000000,
    "vehicle": "Sedán",
    "package": "Básico",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 4,
    "client_id": 4,
    "washer_id": 1,
    "date": "2026-12-15",
    "hour": 15,
    "starts_at": 1797364800000,
    "vehicle": "Sedán",
    "package": "Básico",
    "status": "reservada",
    "reverted_until": null
  }
]
```

## attentions (2)

```json
[
  {
    "reservation_id": 2,
    "status": "En espera",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
    "received_by": 4,
    "ticket_hash": "***",
    "version": 2,
    "notice": null,
    "notice_round": 0
  },
  {
    "reservation_id": 3,
    "status": "En espera",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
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

