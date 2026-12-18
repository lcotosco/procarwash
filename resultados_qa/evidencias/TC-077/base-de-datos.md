# TC-077: estado final de la base

## reservations (6)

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
    "package": "Básico",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 2,
    "client_id": 1,
    "washer_id": 2,
    "date": "2026-12-09",
    "hour": 10,
    "starts_at": 1796828400000,
    "vehicle": "Sedán",
    "package": "Completo",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 3,
    "client_id": 2,
    "washer_id": 2,
    "date": "2026-12-09",
    "hour": 11,
    "starts_at": 1796832000000,
    "vehicle": "SUV",
    "package": "Básico",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 4,
    "client_id": 3,
    "washer_id": 2,
    "date": "2026-12-09",
    "hour": 12,
    "starts_at": 1796835600000,
    "vehicle": "SUV",
    "package": "Completo",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 5,
    "client_id": 4,
    "washer_id": 2,
    "date": "2026-12-09",
    "hour": 15,
    "starts_at": 1796846400000,
    "vehicle": "Camioneta",
    "package": "Básico",
    "status": "atendida",
    "reverted_until": null
  },
  {
    "id": 6,
    "client_id": 5,
    "washer_id": 2,
    "date": "2026-12-09",
    "hour": 16,
    "starts_at": 1796850000000,
    "vehicle": "Camioneta",
    "package": "Completo",
    "status": "atendida",
    "reverted_until": null
  }
]
```

## attentions (6)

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
  },
  {
    "reservation_id": 2,
    "status": "Cerrado",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
    "received_by": 5,
    "ticket_hash": "***",
    "version": 6,
    "notice": null,
    "notice_round": 0
  },
  {
    "reservation_id": 3,
    "status": "Cerrado",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
    "received_by": 5,
    "ticket_hash": "***",
    "version": 6,
    "notice": null,
    "notice_round": 0
  },
  {
    "reservation_id": 4,
    "status": "Cerrado",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
    "received_by": 5,
    "ticket_hash": "***",
    "version": 6,
    "notice": null,
    "notice_round": 0
  },
  {
    "reservation_id": 5,
    "status": "Cerrado",
    "plate": "ABC-123",
    "note": "",
    "no_damage": 1,
    "received_by": 5,
    "ticket_hash": "***",
    "version": 6,
    "notice": null,
    "notice_round": 0
  },
  {
    "reservation_id": 6,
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

## payments (6)

```json
[
  {
    "id": 1,
    "reservation_id": 1,
    "washer_id": 2,
    "vehicle": "Sedán",
    "package": "Básico",
    "total": 1500,
    "received": 1500,
    "change": 0,
    "commission": 150,
    "paid_at": 1796810400000,
    "paid_date": "2026-12-09",
    "cashier_id": 1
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
    "paid_at": 1796810400000,
    "paid_date": "2026-12-09",
    "cashier_id": 1
  },
  {
    "id": 3,
    "reservation_id": 3,
    "washer_id": 2,
    "vehicle": "SUV",
    "package": "Básico",
    "total": 2000,
    "received": 2000,
    "change": 0,
    "commission": 240,
    "paid_at": 1796810400000,
    "paid_date": "2026-12-09",
    "cashier_id": 1
  },
  {
    "id": 4,
    "reservation_id": 4,
    "washer_id": 2,
    "vehicle": "SUV",
    "package": "Completo",
    "total": 4000,
    "received": 4000,
    "change": 0,
    "commission": 480,
    "paid_at": 1796810400000,
    "paid_date": "2026-12-09",
    "cashier_id": 1
  },
  {
    "id": 5,
    "reservation_id": 5,
    "washer_id": 2,
    "vehicle": "Camioneta",
    "package": "Básico",
    "total": 2500,
    "received": 2500,
    "change": 0,
    "commission": 375,
    "paid_at": 1796810400000,
    "paid_date": "2026-12-09",
    "cashier_id": 1
  },
  {
    "id": 6,
    "reservation_id": 6,
    "washer_id": 2,
    "vehicle": "Camioneta",
    "package": "Completo",
    "total": 5000,
    "received": 5000,
    "change": 0,
    "commission": 750,
    "paid_at": 1796810400000,
    "paid_date": "2026-12-09",
    "cashier_id": 1
  }
]
```

