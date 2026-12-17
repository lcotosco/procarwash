# TC-194: llamadas a la API

## 1. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112233",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Juan",
  "role": "Lavador",
  "mustChangePassword": false
}
```

## 2. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112234",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Luis",
  "role": "Lavador",
  "mustChangePassword": false
}
```

## 3. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112235",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Pedro",
  "role": "Lavador",
  "mustChangePassword": false
}
```

## 4. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200003",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Recepcionista",
  "role": "Recepcionista",
  "mustChangePassword": false
}
```

## 5. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200004",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Cajero",
  "role": "Cajero",
  "mustChangePassword": false
}
```

## 6. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200005",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Administrador",
  "role": "Administrador",
  "mustChangePassword": false
}
```

## 7. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678912",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Ana",
  "pushEnabled": true
}
```

## 8. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-93df3129bfa1df1a150f4228-aa99c86f9d807096"
}
```

## 9. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-93df3129bfa1df1a150f4228-aa99c86f9d807096"
}
```

Respuesta:

```json
{
  "id": 1,
  "ticket": "***",
  "vehicle": "Sedán",
  "package": "Básico",
  "date": "2026-12-15",
  "hour": 10
}
```

## 10. POST /api/staff/attentions/1/intake → 201

Petición:

```json
{
  "ticket": "***",
  "plate": "ABC-123"
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "En espera",
  "damage": "Sin daños visibles",
  "photos": 0,
  "plate": "ABC-123"
}
```

## 11. POST /api/staff/attentions/1/status → 200

Petición:

```json
{
  "status": "En lavado"
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "En lavado",
  "version": 3,
  "message": "Se guardó correctamente"
}
```

## 12. POST /api/staff/attentions/1/status → 200

Petición:

```json
{
  "status": "En secado"
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "En secado",
  "version": 4,
  "message": "Se guardó correctamente"
}
```

## 13. POST /api/staff/attentions/1/status → 200

Petición:

```json
{
  "status": "Listo para recoger"
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "Listo para recoger",
  "version": 5,
  "message": "Se guardó correctamente"
}
```

## 14. POST /api/staff/attentions/1/correct → 200

Petición:

```json
{
  "status": "En secado",
  "reason": "Marcado antes de tiempo"
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "En secado",
  "from": "Listo para recoger",
  "version": 6
}
```

## 15. POST /api/staff/attentions/1/status → 200

Petición:

```json
{
  "status": "Listo para recoger"
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "Listo para recoger",
  "version": 7,
  "message": "Se guardó correctamente"
}
```

