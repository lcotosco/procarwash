# TC-136: llamadas a la API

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

## 2. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112234",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Luis",
  "role": "Lavador",
  "mustChangePassword": false
}
```

## 3. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112235",
  "password": "***"
}
```

Respuesta:

```json
{
  "token": "***",
  "names": "Pedro",
  "role": "Lavador",
  "mustChangePassword": false
}
```

## 4. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112277",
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

## 5. POST /api/client/login → 200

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

## 6. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-4147f55f23e2ebeff86deea9-5d42c48715976eaa"
}
```

## 7. POST /api/staff/scan → 200

Petición:

```json
{
  "qr": "CW-4147f55f23e2ebeff86deea9-5d42c48715976eaa"
}
```

Respuesta:

```json
{
  "id": 1,
  "ticket": "***",
  "vehicle": "Sedán",
  "package": "Básico",
  "date": "2026-12-15",
  "hour": 10
}
```

## 8. POST /api/staff/attentions/1/intake → 201

Petición:

```json
{
  "ticket": "***",
  "plate": "ABC-123",
  "note": "Rayón puerta izquierda"
}
```

Respuesta:

```json
{
  "id": 1,
  "status": "En espera",
  "damage": "Sin daños visibles",
  "photos": 0,
  "plate": "ABC-123"
}
```

## 9. PUT /api/staff/attentions/1/note → 405

Petición:

```json
{
  "note": "Sin daños"
}
```

Respuesta:

```json
{
  "code": "IMMUTABLE",
  "message": "El registro guardado no se puede modificar ni eliminar"
}
```

## 10. PATCH /api/staff/attentions/1/note → 405

Petición:

```json
{
  "note": "Sin daños"
}
```

Respuesta:

```json
{
  "code": "IMMUTABLE",
  "message": "El registro guardado no se puede modificar ni eliminar"
}
```

## 11. DELETE /api/staff/attentions/1/note → 405

Petición:

```json
{
  "note": "Sin daños"
}
```

Respuesta:

```json
{
  "code": "IMMUTABLE",
  "message": "El registro guardado no se puede modificar ni eliminar"
}
```

