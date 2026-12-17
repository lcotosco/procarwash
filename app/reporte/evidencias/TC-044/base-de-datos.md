# TC-044: estado final de la base

## reservations (6)

```json
[
  {
    "id": 1,
    "client_id": 1,
    "washer_id": 1,
    "date": "2026-12-15",
    "hour": 9,
    "starts_at": 1797343200000,
    "vehicle": "Sedán",
    "package": "Básico",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 2,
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
    "id": 3,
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
    "id": 4,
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
    "id": 5,
    "client_id": 4,
    "washer_id": 1,
    "date": "2026-12-15",
    "hour": 15,
    "starts_at": 1797364800000,
    "vehicle": "Sedán",
    "package": "Básico",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 6,
    "client_id": 5,
    "washer_id": 1,
    "date": "2026-12-15",
    "hour": 16,
    "starts_at": 1797368400000,
    "vehicle": "Sedán",
    "package": "Básico",
    "status": "no_asistio",
    "reverted_until": null
  }
]
```

## attentions (5)

```json
[
  {
    "reservation_id": 1,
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
    "reservation_id": 2,
    "status": "En lavado",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
    "received_by": 4,
    "ticket_hash": "***",
    "version": 3,
    "notice": null,
    "notice_round": 0
  },
  {
    "reservation_id": 3,
    "status": "En secado",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
    "received_by": 4,
    "ticket_hash": "***",
    "version": 4,
    "notice": null,
    "notice_round": 0
  },
  {
    "reservation_id": 4,
    "status": "Listo para recoger",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
    "received_by": 4,
    "ticket_hash": "***",
    "version": 5,
    "notice": null,
    "notice_round": 0
  },
  {
    "reservation_id": 5,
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

## payments (1)

```json
[
  {
    "id": 1,
    "reservation_id": 5,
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
  }
]
```

