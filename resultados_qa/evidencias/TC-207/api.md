# TC-207: llamadas a la API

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

## 2. POST /api/client/register → 201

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

## 3. POST /api/client/register → 409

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
  "code": "USER_EXISTS",
  "message": "Usuario se encuentra registrado"
}
```

