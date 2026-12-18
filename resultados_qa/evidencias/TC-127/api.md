# TC-127: llamadas a la API

## 1. POST /api/client/register → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "60000000",
  "names": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "u0@dominio.com",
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

## 2. POST /api/client/register → 422

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "60000001",
  "names": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "u1@dominio.com",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "INVALID_FIELD",
  "message": "Campo obligatorio (máximo 60)",
  "field": "names"
}
```

## 3. POST /api/client/register → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "60000002",
  "names": "Ana",
  "surnames": "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
  "phone": "987654321",
  "email": "u2@dominio.com",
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

## 4. POST /api/client/register → 422

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "60000003",
  "names": "Ana",
  "surnames": "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
  "phone": "987654321",
  "email": "u3@dominio.com",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "INVALID_FIELD",
  "message": "Campo obligatorio (máximo 60)",
  "field": "surnames"
}
```

## 5. POST /api/client/register → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "60000004",
  "names": "Ana",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@dominio.com",
  "password": "***"
}
```

Respuesta:

```json
{
  "id": 3,
  "message": "Registro exitoso"
}
```

## 6. POST /api/client/register → 422

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "60000005",
  "names": "Ana",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa@dominio.com",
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

