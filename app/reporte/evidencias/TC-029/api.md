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
  "qr": "CW-a02695dcc6442cbe621e2d4c-7faf8b0473cf7a32"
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
  "qr": "CW-fe410aa5347a53ab88daa696-5b89752eba531aa0"
}
```

## 8. POST /api/staff/scan → 422

Petición:

```json
{
  "qr": "CW-a02695dcc6442cbe621e2d4c-7faf8b0473cf7a32"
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
  "qr": "CW-fe410aa5347a53ab88daa696-5b89752eba531aa0"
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

