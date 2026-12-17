# TC-083: llamadas a la API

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
  "docNumber": "4011223",
  "names": "Juan",
  "surnames": "Quispe",
  "email": "juan.quispe@dominio.com",
  "role": "Lavador"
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

## 4. POST /api/staff/users → 422

Petición:

```json
{
  "docType": "CE",
  "docNumber": "00123456",
  "names": "Juan",
  "surnames": "Quispe",
  "email": "juan.quispe@dominio.com",
  "role": "Lavador"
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

## 5. POST /api/staff/users → 422

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40112233",
  "names": "Juan",
  "surnames": "Quispe",
  "email": "juan@",
  "role": "Lavador"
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

