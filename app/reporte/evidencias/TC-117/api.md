# TC-117: llamadas a la API

## 1. POST /api/client/register → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678099",
  "names": "Ana",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "dos@dominio.com",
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

## 2. POST /api/client/register → 409

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678099",
  "names": "Ana",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "uno@dominio.com",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "USER_EXISTS",
  "message": "Usuario se encuentra registrado"
}
```

