# TC-086: llamadas a la API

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
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 3,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 4. POST /api/staff/login → 200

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
  "role": "Cajero",
  "mustChangePassword": false
}
```

