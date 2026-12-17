# TC-192: llamadas a la API

## 1. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200000",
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

## 2. POST /api/staff/login → 200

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

## 3. POST /api/staff/login → 200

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

## 4. POST /api/staff/login → 200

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

## 5. POST /api/client/login → 200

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

## 6. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "71234567",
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

## 7. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-fbc2f1cb5d477f57365f50a3-6a5cc99544fe28a8"
}
```

## 8. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-81e4343070c3db9da87abed9-456b1da69af01b99"
}
```

## 9. POST /api/staff/users/2/deactivate → 500

Respuesta:

```json
{
  "code": "INTERNAL",
  "message": "Error interno"
}
```

