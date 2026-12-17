# TC-003: llamadas a la API

## 1. POST /api/client/register → 422

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "4567891",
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
  "code": "INVALID_DOCUMENT",
  "message": "Número de documento no válido",
  "field": "docNumber"
}
```

## 2. POST /api/client/register → 422

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "456789123",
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
  "code": "INVALID_DOCUMENT",
  "message": "Número de documento no válido",
  "field": "docNumber"
}
```

## 3. POST /api/client/register → 422

Petición:

```json
{
  "docType": "CE",
  "docNumber": "00123456",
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
  "code": "INVALID_DOCUMENT",
  "message": "Número de documento no válido",
  "field": "docNumber"
}
```

## 4. POST /api/client/register → 422

Petición:

```json
{
  "docType": "CE",
  "docNumber": "0012345678901",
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
  "code": "INVALID_DOCUMENT",
  "message": "Número de documento no válido",
  "field": "docNumber"
}
```

