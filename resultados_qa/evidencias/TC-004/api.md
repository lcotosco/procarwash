# TC-004: llamadas a la API

## 1. POST /api/client/register → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678001",
  "names": "Ana",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "clave6@dominio.com",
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

## 2. POST /api/client/register → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678002",
  "names": "Ana",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "clave8@dominio.com",
  "password": "***"
}
```

Respuesta:

```json
{
  "id": 2,
  "message": "Registro exitoso"
}
```

