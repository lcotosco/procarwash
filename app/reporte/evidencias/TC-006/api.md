# TC-006: llamadas a la API

## 1. POST /api/client/register → 422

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
  "code": "PASSWORD_FORMAT",
  "message": "Contraseña no cumple formato",
  "field": "password"
}
```

## 2. POST /api/client/register → 422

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
  "code": "PASSWORD_FORMAT",
  "message": "Contraseña no cumple formato",
  "field": "password"
}
```

## 3. POST /api/client/register → 422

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
  "code": "PASSWORD_FORMAT",
  "message": "Contraseña no cumple formato",
  "field": "password"
}
```

