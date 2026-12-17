# TC-125: llamadas a la API

## 1. POST /api/client/recover → 202

Petición:

```json
{
  "email": "ana.perez@dominio.com"
}
```

Respuesta:

```json
{
  "message": "Si el correo está registrado, recibirás un enlace"
}
```

## 2. POST /api/client/recover → 202

Petición:

```json
{
  "email": "ana.perez@dominio.com"
}
```

Respuesta:

```json
{
  "message": "Si el correo está registrado, recibirás un enlace"
}
```

## 3. POST /api/client/recover → 202

Petición:

```json
{
  "email": "ana.perez@dominio.com"
}
```

Respuesta:

```json
{
  "message": "Si el correo está registrado, recibirás un enlace"
}
```

## 4. POST /api/client/recover → 429

Petición:

```json
{
  "email": "ana.perez@dominio.com"
}
```

Respuesta:

```json
{
  "code": "TOO_MANY_REQUESTS",
  "message": "Demasiadas solicitudes. Inténtalo más tarde"
}
```

## 5. POST /api/client/recover → 202

Petición:

```json
{
  "email": "ana.perez@dominio.com"
}
```

Respuesta:

```json
{
  "message": "Si el correo está registrado, recibirás un enlace"
}
```

