# TC-082: llamadas a la API

## 1. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40000001",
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

## 2. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40000002",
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

## 3. POST /api/staff/users → 422

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40112244",
  "names": "Juan",
  "surnames": "Quispe",
  "email": "juan.quispe@dominio.com",
  "roles": []
}
```

Respuesta:

```json
{
  "code": "INVALID_ROLE",
  "message": "Asigna exactamente un rol",
  "field": "role"
}
```

## 4. POST /api/staff/users → 422

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40112244",
  "names": "Juan",
  "surnames": "Quispe",
  "email": "juan.quispe@dominio.com",
  "roles": [
    "Cajero",
    "Lavador"
  ]
}
```

Respuesta:

```json
{
  "code": "INVALID_ROLE",
  "message": "Asigna exactamente un rol",
  "field": "role"
}
```

