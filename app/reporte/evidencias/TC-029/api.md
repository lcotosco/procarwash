# TC-029: llamadas a la API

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

## 4. POST /api/client/login → 200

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
  "pushEnabled": false
}
```

## 5. POST /api/staff/login → 200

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

## 6. POST /api/client/reservations → 201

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
  "qr": "CW-f5915a3892dcb1294f8dc4e0-9472a2e0b8e22861"
}
```

## 7. PUT /api/client/reservations/1 → 200

Petición:

```json
{
  "hour": 16
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-da6291f2b5d5952ce132e7bf-51a31f5c26fff7f3"
}
```

## 8. POST /api/staff/scan → 422

Petición:

```json
{
  "qr": "CW-f5915a3892dcb1294f8dc4e0-9472a2e0b8e22861"
}
```

Respuesta:

```json
{
  "code": "QR_REVOKED",
  "message": "QR no disponible"
}
```

## 9. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-da6291f2b5d5952ce132e7bf-51a31f5c26fff7f3"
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
  "hour": 16
}
```

