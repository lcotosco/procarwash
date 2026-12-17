# TC-151: llamadas a la API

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

## 2. POST /api/client/register → 409

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40112233",
  "names": "Ana",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "juan.cliente@dominio.com",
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

## 3. POST /api/client/register → 409

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40112244",
  "names": "Ana",
  "surnames": "Pérez Soto",
  "phone": "987654321",
  "email": "pedro.cliente@dominio.com",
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

