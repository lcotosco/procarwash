# TC-058: llamadas a la API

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
  "qr": "CW-107ed824a6c4a7b174e61330-b4ca478a75ef674e"
}
```

## 7. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-107ed824a6c4a7b174e61330-b4ca478a75ef674e"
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

## 8. POST /api/staff/attentions/1/intake → 201

Petición:

```json
{
  "ticket": "***",
  "plate": "ABC-123",
  "note": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "photos": [
    {
      "data": "iVBORw0KGgoBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB… (13981016 caracteres)"
    },
    {
      "data": "iVBORw0KGgoBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB… (13981016 caracteres)"
    },
    {
      "data": "iVBORw0KGgoBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEB… (13981016 caracteres)"
    }
  ]
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "En espera",
  "damage": "Con fotografías",
  "photos": 3,
  "plate": "ABC-123"
}
```

