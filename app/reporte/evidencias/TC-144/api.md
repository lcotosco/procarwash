# TC-144: llamadas a la API

## 1. POST /api/client/login → 401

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
  "code": "INVALID_CREDENTIALS",
  "message": "Credenciales incorrectas"
}
```

## 2. POST /api/client/login → 401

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
  "code": "INVALID_CREDENTIALS",
  "message": "Credenciales incorrectas"
}
```

## 3. POST /api/client/login → 401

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
  "code": "INVALID_CREDENTIALS",
  "message": "Credenciales incorrectas"
}
```

## 4. POST /api/client/login → 423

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
  "code": "ACCOUNT_LOCKED",
  "message": "Cuenta bloqueada. Vuelve a intentarlo en 1 hora"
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

