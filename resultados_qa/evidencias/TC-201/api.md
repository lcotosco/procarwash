# TC-201: llamadas a la API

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
  "docNumber": "40113360",
  "names": "Cajero",
  "surnames": "Prueba 0",
  "email": "caja0@dominio.com",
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
  "docNumber": "40113361",
  "names": "Cajero",
  "surnames": "Prueba 1",
  "email": "caja1@dominio.com",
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

## 4. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113362",
  "names": "Cajero",
  "surnames": "Prueba 2",
  "email": "caja2@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 4,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 5. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113363",
  "names": "Cajero",
  "surnames": "Prueba 3",
  "email": "caja3@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 5,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 6. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113364",
  "names": "Cajero",
  "surnames": "Prueba 4",
  "email": "caja4@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 6,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 7. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113365",
  "names": "Cajero",
  "surnames": "Prueba 5",
  "email": "caja5@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 7,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 8. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113366",
  "names": "Cajero",
  "surnames": "Prueba 6",
  "email": "caja6@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 8,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 9. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113367",
  "names": "Cajero",
  "surnames": "Prueba 7",
  "email": "caja7@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 9,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 10. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113368",
  "names": "Cajero",
  "surnames": "Prueba 8",
  "email": "caja8@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 10,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 11. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113369",
  "names": "Cajero",
  "surnames": "Prueba 9",
  "email": "caja9@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 11,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 12. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113370",
  "names": "Cajero",
  "surnames": "Prueba 10",
  "email": "caja10@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 12,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 13. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113371",
  "names": "Cajero",
  "surnames": "Prueba 11",
  "email": "caja11@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 13,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 14. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113372",
  "names": "Cajero",
  "surnames": "Prueba 12",
  "email": "caja12@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 14,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 15. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113373",
  "names": "Cajero",
  "surnames": "Prueba 13",
  "email": "caja13@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 15,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 16. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113374",
  "names": "Cajero",
  "surnames": "Prueba 14",
  "email": "caja14@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 16,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 17. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113375",
  "names": "Cajero",
  "surnames": "Prueba 15",
  "email": "caja15@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 17,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 18. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113376",
  "names": "Cajero",
  "surnames": "Prueba 16",
  "email": "caja16@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 18,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 19. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113377",
  "names": "Cajero",
  "surnames": "Prueba 17",
  "email": "caja17@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 19,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 20. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113378",
  "names": "Cajero",
  "surnames": "Prueba 18",
  "email": "caja18@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 20,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

## 21. POST /api/staff/users → 201

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "40113379",
  "names": "Cajero",
  "surnames": "Prueba 19",
  "email": "caja19@dominio.com",
  "role": "Cajero"
}
```

Respuesta:

```json
{
  "id": 21,
  "status": "Activo",
  "role": "Cajero",
  "invitation": "ENVIADA"
}
```

