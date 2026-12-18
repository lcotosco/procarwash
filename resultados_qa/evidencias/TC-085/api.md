# TC-085: llamadas a la API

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

## 3. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200002",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Cajero",
  "role": "Cajero",
  "mustChangePassword": false
}
```

## 4. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200004",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Cajero",
  "role": "Cajero",
  "mustChangePassword": false
}
```

## 5. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200005",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Lavador",
  "role": "Lavador",
  "mustChangePassword": false
}
```

## 6. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40200006",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Recepcionista",
  "role": "Recepcionista",
  "mustChangePassword": false
}
```

## 7. POST /api/staff/users → 403

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40112255",
  "names": "Juan",
  "surnames": "Quispe",
  "email": "juan.quispe@dominio.com",
  "role": "Lavador"
}
```

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 8. POST /api/staff/users/3/deactivate → 403

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 9. POST /api/staff/users/4/reactivate → 403

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 10. POST /api/staff/users/3/reset-password → 403

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 11. POST /api/staff/users → 403

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40112255",
  "names": "Juan",
  "surnames": "Quispe",
  "email": "juan.quispe@dominio.com",
  "role": "Lavador"
}
```

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 12. POST /api/staff/users/3/deactivate → 403

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 13. POST /api/staff/users/4/reactivate → 403

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 14. POST /api/staff/users/3/reset-password → 403

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 15. POST /api/staff/users → 403

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40112255",
  "names": "Juan",
  "surnames": "Quispe",
  "email": "juan.quispe@dominio.com",
  "role": "Lavador"
}
```

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 16. POST /api/staff/users/3/deactivate → 403

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 17. POST /api/staff/users/4/reactivate → 403

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

## 18. POST /api/staff/users/3/reset-password → 403

Respuesta:

```json
{
  "code": "FORBIDDEN",
  "message": "No autorizado"
}
```

