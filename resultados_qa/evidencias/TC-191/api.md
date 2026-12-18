# TC-191: llamadas a la API

## 1. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200000",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Administrador",
  "role": "Administrador",
  "mustChangePassword": false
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

## 3. POST /api/staff/users → 409

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "45678912",
  "names": "Rosa",
  "surnames": "Díaz Vega",
  "email": "rosa.diaz@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "code": "USER_EXISTS",
  "message": "Usuario se encuentra registrado"
}
```

