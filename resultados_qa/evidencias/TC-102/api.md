# TC-102: llamadas a la API

## 1. POST /api/client/register → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678912",
  "names": "Ana",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "ana.perez@dominio.com",
  "password": "***"
}
```

Respuesta:

```json
{
  "id": 1,
  "message": "Registro exitoso"
}
```

## 2. POST /api/client/login → 200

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

