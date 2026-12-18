# TC-142: llamadas a la API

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
  "docNumber": "40112233",
  "names": "Juan",
  "surnames": "Quispe",
  "email": "juan@dominio.com",
  "role": "Lavador"
}
```

Respuesta:

```json
{
  "id": 2,
  "status": "Activo",
  "role": "Lavador",
  "invitation": "PENDIENTE_ENVIO"
}
```

## 3. POST /api/staff/users/2/resend-invitation → 200

Respuesta:

```json
{
  "id": 2,
  "invitation": "ENVIADA"
}
```

