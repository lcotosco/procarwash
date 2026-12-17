# TC-141: llamadas a la API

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

## 2. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113301",
  "names": "Rita",
  "surnames": "Vega",
  "email": "r40113301@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 2,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 3. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113302",
  "names": "Rita",
  "surnames": "Vega",
  "email": "r40113302@dominio.com",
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
  "username": "40113301",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Rita",
  "role": "Cajero",
  "mustChangePassword": true
}
```

## 5. POST /api/staff/login → 401

Petición:

```json
{
  "username": "40113302",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "TEMP_PASSWORD_EXPIRED",
  "message": "La clave temporal venció. Pide al administrador que la restablezca"
}
```

## 6. POST /api/staff/users/3/reset-password → 200

Respuesta:

```json
{
  "id": 3,
  "message": "Clave temporal enviada por correo"
}
```

