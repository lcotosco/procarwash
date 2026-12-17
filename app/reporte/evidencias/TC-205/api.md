# TC-205: llamadas a la API

## 1. POST /api/staff/login → 200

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

## 2. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112288",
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

## 3. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112299",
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

## 4. POST /api/staff/login → 403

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
  "code": "UNKNOWN_DEVICE",
  "message": "Dispositivo no reconocido"
}
```

## 5. POST /api/staff/login → 403

Petición:

```json
{
  "username": "40112288",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "UNKNOWN_DEVICE",
  "message": "Dispositivo no reconocido"
}
```

## 6. POST /api/staff/login → 403

Petición:

```json
{
  "username": "40112299",
  "password": "***"
}
```

Respuesta:

```json
{
  "code": "UNKNOWN_DEVICE",
  "message": "Dispositivo no reconocido"
}
```

## 7. POST /api/staff/login → 200

Petición:

```json
{
  "username": "40112299",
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

