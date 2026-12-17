# TC-084: llamadas a la API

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

## 3. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40112233",
  "names": "Juan",
  "surnames": "Quispe",
  "email": "juan.quispe@dominio.com",
  "role": "Lavador"
}
```

Respuesta:

```json
{
  "id": 3,
  "status": "Activo",
  "role": "Lavador",
  "invitation": "ENVIADA"
}
```

## 4. POST /api/staff/users → 409

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40112233",
  "names": "Juan",
  "surnames": "Quispe",
  "email": "juan.quispe@dominio.com",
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

