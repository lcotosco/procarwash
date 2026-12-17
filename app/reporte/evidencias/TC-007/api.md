# TC-007: llamadas a la API

## 1. POST /api/client/register → 422

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678912",
  "names": "Ana",
  "surnames": "Pérez Soto",
  "phone": "887654321",
  "email": "ana.perez@dominio.com",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "INVALID_PHONE",
  "message": "Celular no válido",
  "field": "phone"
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
  "phone": "98765432",
  "email": "ana.perez@dominio.com",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "INVALID_PHONE",
  "message": "Celular no válido",
  "field": "phone"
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
  "phone": "9876543210",
  "email": "ana.perez@dominio.com",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "INVALID_PHONE",
  "message": "Celular no válido",
  "field": "phone"
}
```

## 4. POST /api/client/register → 422

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678912",
  "names": "Ana",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "ana.perez@",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "INVALID_EMAIL",
  "message": "Correo no válido",
  "field": "email"
}
```

