# TC-164: llamadas a la API

Se muestran 200 de 303 llamadas.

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

## 4. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000000",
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

## 5. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 1,
  "qr": "CW-a7d03efd86307cdc3c621d5f-d5ef729cba8f5289"
}
```

## 6. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000001",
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

## 7. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 2,
  "qr": "CW-50e4a5820b5f5debc7a66d8c-886ef7d366fcb34d"
}
```

## 8. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000002",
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

## 9. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 3,
  "qr": "CW-2b78548c1310c4ce6b1b9a5b-23834cdc975f1787"
}
```

## 10. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000003",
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

## 11. POST /api/client/reservations → 201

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
  "id": 4,
  "qr": "CW-da733fc9d677aef214bd2d7e-84e7ed5373dca86b"
}
```

## 12. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000004",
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

## 13. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 5,
  "qr": "CW-becadb90cd62f5e3fb24561c-542ac97022b6c4da"
}
```

## 14. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000005",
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

## 15. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 6,
  "qr": "CW-d4e6d65082efa0ef2c6feb2b-70dc5bf6dd2833a2"
}
```

## 16. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000006",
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

## 17. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 7,
  "qr": "CW-4534d6e2fc187de806cda18a-b4550967c6949c85"
}
```

## 18. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000007",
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

## 19. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 8,
  "qr": "CW-9add27613143ef907f0f636a-02452fb561a2cd26"
}
```

## 20. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000008",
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

## 21. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 9,
  "qr": "CW-50d17ea001e276bf7a5de971-60a23f54b1cea33a"
}
```

## 22. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000009",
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

## 23. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 10,
  "qr": "CW-c698328768c19daf1bd9dd73-1a09566b0521c8b0"
}
```

## 24. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000010",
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

## 25. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 11,
  "qr": "CW-6787a19a357f7b7ca41545c0-fe4407b5892d5b58"
}
```

## 26. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000011",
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

## 27. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 12,
  "qr": "CW-e58091a6f8a946ef175d6128-8df8fef2e93509cc"
}
```

## 28. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000012",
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

## 29. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 13,
  "qr": "CW-61ace150a4ba768107d23ab7-3c8b76ac2586d782"
}
```

## 30. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000013",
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

## 31. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 14,
  "qr": "CW-ada4d008a33898796aab98da-f5bf68f423512417"
}
```

## 32. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000014",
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

## 33. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 15,
  "qr": "CW-239911bc5c030d08eee3ec9c-3d4ae1f49e5900a0"
}
```

## 34. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000015",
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

## 35. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 16,
  "qr": "CW-c7d1113735bd2e60b78b0d9d-1a0add17093a467c"
}
```

## 36. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000016",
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

## 37. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 17,
  "qr": "CW-d89ccaa30d8c05ea625984a3-9bb56101bd0fb770"
}
```

## 38. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000017",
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

## 39. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 18,
  "qr": "CW-816c6ed6828dc66459bba6b1-411ef8e5684e7970"
}
```

## 40. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000018",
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

## 41. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 19,
  "qr": "CW-086d7eb560e0a699d36e47e1-541425039040cc32"
}
```

## 42. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000019",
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

## 43. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 20,
  "qr": "CW-681f51b3fed6a6b821664cfb-f5215f5a9bbed4ad"
}
```

## 44. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000020",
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

## 45. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-15",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 21,
  "qr": "CW-ccb01cb1ba2f65b2cf013e04-0c8dd63eae765701"
}
```

## 46. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000021",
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

## 47. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 22,
  "qr": "CW-6d93b3c27dd62012e99080f1-6fb7f4c7b9d15423"
}
```

## 48. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000022",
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

## 49. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 23,
  "qr": "CW-1e13129e0545b11a81c98f8f-a580dd3e11cbed82"
}
```

## 50. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000023",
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

## 51. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 24,
  "qr": "CW-d640e39954e0e171682819f2-eb54178758aa0f34"
}
```

## 52. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000024",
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

## 53. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 25,
  "qr": "CW-5d2335eca8298560e5ade75d-10ecf7595e53df25"
}
```

## 54. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000025",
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

## 55. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 26,
  "qr": "CW-72bf71a09137ea2bab39cf03-cdbcf593a29769b5"
}
```

## 56. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000026",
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

## 57. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 27,
  "qr": "CW-b7aaa4ab3249d81605f25fd4-54062ab86bbd92b5"
}
```

## 58. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000027",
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

## 59. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 28,
  "qr": "CW-9ebcae3c2e8379b9650fab79-28000db2613549dd"
}
```

## 60. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000028",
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

## 61. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 29,
  "qr": "CW-f23fdc459703476376fc5f21-1e540a83c62611c5"
}
```

## 62. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000029",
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

## 63. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 30,
  "qr": "CW-8d7a3380889379e3e82df9a4-919ad1f0a1f364a5"
}
```

## 64. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000030",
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

## 65. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 31,
  "qr": "CW-1965b7f354d961c2e8d219fa-4dd40c4e4a3b1265"
}
```

## 66. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000031",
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

## 67. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 32,
  "qr": "CW-330a7bb432529c7b8912093c-b3a7efc6bef9f4e8"
}
```

## 68. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000032",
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

## 69. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 33,
  "qr": "CW-999b45f9996a4a3d77713d4e-b3c5ae924830b9cd"
}
```

## 70. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000033",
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

## 71. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 34,
  "qr": "CW-210e1011a345f163bf4e6ad7-ea1b2a734e390444"
}
```

## 72. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000034",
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

## 73. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 35,
  "qr": "CW-0e429621d948e4b0185c4de6-74040a250b1d8e7b"
}
```

## 74. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000035",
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

## 75. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 36,
  "qr": "CW-e2ed7885f518262ed3cf088e-7afc338d37b80f16"
}
```

## 76. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000036",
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

## 77. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 37,
  "qr": "CW-b18476ca8bb176104b2a4913-a3c5108a22043a51"
}
```

## 78. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000037",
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

## 79. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 38,
  "qr": "CW-5cfd519d96a12346954457ca-7207c6a0e268df1c"
}
```

## 80. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000038",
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

## 81. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 39,
  "qr": "CW-81efeed550286cee629a4499-b8ce3e8c204e70f7"
}
```

## 82. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000039",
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

## 83. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 40,
  "qr": "CW-62c926d40f18229afc2fd32b-0682c33c25e98752"
}
```

## 84. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000040",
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

## 85. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 41,
  "qr": "CW-93474d90fa87965d141a11b7-a48b5cc7f2c9ce89"
}
```

## 86. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000041",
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

## 87. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-16",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 42,
  "qr": "CW-8944a586b0e5644c6f4b8b9c-fbae6f5526804108"
}
```

## 88. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000042",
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

## 89. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 43,
  "qr": "CW-d46bd8234e0cc17181b74b9b-46f5632203f16ab8"
}
```

## 90. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000043",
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

## 91. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 44,
  "qr": "CW-487189a68913867361d5ddab-e6a17124fc18b10d"
}
```

## 92. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000044",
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

## 93. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 45,
  "qr": "CW-fcafe00f340a873643386b72-cf74afc41803751d"
}
```

## 94. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000045",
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

## 95. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 46,
  "qr": "CW-97da70689f1c8e3f50a93edf-e1fc32554ba640c4"
}
```

## 96. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000046",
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

## 97. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 47,
  "qr": "CW-50d66341af936496ca15c84b-cfac15f52ea35e1f"
}
```

## 98. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000047",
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

## 99. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 48,
  "qr": "CW-46b93e52c999e88702161621-423f0d50f711b7c2"
}
```

## 100. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000048",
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

## 101. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 49,
  "qr": "CW-bbefc01676f73ebeec44be3e-a8a4ff56f1035212"
}
```

## 102. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000049",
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

## 103. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 50,
  "qr": "CW-63ef9e39004c2dc10626baac-6089b60615031726"
}
```

## 104. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000050",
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

## 105. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 51,
  "qr": "CW-1223ad2edced0d145ddcb134-ad77603b1713ec5b"
}
```

## 106. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000051",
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

## 107. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 52,
  "qr": "CW-e588ee762f5d5bf923d727b3-aa39ec41ef98bbf9"
}
```

## 108. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000052",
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

## 109. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 53,
  "qr": "CW-11e63812aea26bf0c010f7ba-4ff25745ef8a52a5"
}
```

## 110. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000053",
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

## 111. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 54,
  "qr": "CW-77c5719397bfdaf0bda0f759-d64e54ec2f334bc8"
}
```

## 112. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000054",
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

## 113. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 55,
  "qr": "CW-67601092bc1dbb89f5b6c1ac-01c88ccbc9814f69"
}
```

## 114. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000055",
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

## 115. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 56,
  "qr": "CW-7f3e90e276ea581aae906c36-a060b4ca2e46d173"
}
```

## 116. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000056",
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

## 117. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 57,
  "qr": "CW-064b5cf2981cb1e249319529-cf2324cd5a3a8c1c"
}
```

## 118. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000057",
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

## 119. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 58,
  "qr": "CW-791d919afd9fd79a9d0e24c2-0f027afad2e792e8"
}
```

## 120. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000058",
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

## 121. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 59,
  "qr": "CW-5e95001b306ec476a5b3b36f-9381ee88c2527765"
}
```

## 122. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000059",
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

## 123. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 60,
  "qr": "CW-622561f6af6e0ac433d862fb-73e91068e75dc223"
}
```

## 124. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000060",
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

## 125. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 61,
  "qr": "CW-609813341df0048a5d69a06f-b75840ab22e61d88"
}
```

## 126. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000061",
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

## 127. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 62,
  "qr": "CW-9e7e9eb164eb26bae4d5fdb2-04a5ef1af7aab2b8"
}
```

## 128. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000062",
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

## 129. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-17",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 63,
  "qr": "CW-70263a7dfd9dae8012671f2b-54da8c8bb210db19"
}
```

## 130. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000063",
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

## 131. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 64,
  "qr": "CW-d78bde66b4d96d36bb73ba63-be37076ea9813a18"
}
```

## 132. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000064",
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

## 133. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 65,
  "qr": "CW-2c8e8dccafe3e852394c7e47-030536e88c47fbec"
}
```

## 134. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000065",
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

## 135. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 66,
  "qr": "CW-5966fab0d477083cafe0b0e6-8ce7a250918af434"
}
```

## 136. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000066",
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

## 137. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 67,
  "qr": "CW-8c337af8cf8b0d2c193e11fc-dd8316fc982881c3"
}
```

## 138. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000067",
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

## 139. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 68,
  "qr": "CW-3db7b3d9504cae98cef67b4d-f0f4816e1ba7e9de"
}
```

## 140. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000068",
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

## 141. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 69,
  "qr": "CW-48e27ea8b6a4ef539bbabe80-b0e421162d608a85"
}
```

## 142. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000069",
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

## 143. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 70,
  "qr": "CW-4d9b3987096d6d540e776999-58d01aeb1e429e01"
}
```

## 144. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000070",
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

## 145. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 71,
  "qr": "CW-ef25a3fa0282bab99201608a-952aa8ed8130a0c7"
}
```

## 146. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000071",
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

## 147. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 72,
  "qr": "CW-1c6f482906c8be2d112be31d-a38f23b2a10b9b4e"
}
```

## 148. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000072",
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

## 149. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 73,
  "qr": "CW-b7df6adf736e76be34a8542f-8be56bc10c98042f"
}
```

## 150. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000073",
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

## 151. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 74,
  "qr": "CW-686a42c5cd9915b26fca7629-3ed5945a0e57a095"
}
```

## 152. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000074",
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

## 153. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 75,
  "qr": "CW-be65bc5113972ccc2ada6b26-50dc2a45ffaf2cdb"
}
```

## 154. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000075",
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

## 155. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 76,
  "qr": "CW-e3e399a70c294431c03dc983-9590217690ae0820"
}
```

## 156. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000076",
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

## 157. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 77,
  "qr": "CW-ee319d3314bd933f80c1602c-4f56a48551021c9c"
}
```

## 158. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000077",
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

## 159. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 78,
  "qr": "CW-09ac72796be378823a5a93d2-28e2df5ea56ef73e"
}
```

## 160. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000078",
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

## 161. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 79,
  "qr": "CW-33931cd6c4366483bfd5894c-c3c1e8f284878a32"
}
```

## 162. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000079",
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

## 163. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 80,
  "qr": "CW-b94249cac3c3effa41076f36-81fa4cd294043137"
}
```

## 164. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000080",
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

## 165. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 16,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 81,
  "qr": "CW-d10833748d17bc2d1f9761f8-99e709ed9091a92a"
}
```

## 166. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000081",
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

## 167. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 82,
  "qr": "CW-2afd274ade7b14ab278c8068-4f50519d4026c924"
}
```

## 168. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000082",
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

## 169. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 83,
  "qr": "CW-5239f8ac0b7ce5739ae7b152-2a28c168d55b7c73"
}
```

## 170. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000083",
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

## 171. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-18",
  "hour": 17,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 84,
  "qr": "CW-141cb7f6cd71eacf000d517f-ea608bd09beed9fb"
}
```

## 172. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000084",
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

## 173. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 85,
  "qr": "CW-12445ca82b5993e17f24e8c2-4c2344b2db7fbfa2"
}
```

## 174. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000085",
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

## 175. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 86,
  "qr": "CW-3e00427743af0c08e2b25920-c7080d7c36888756"
}
```

## 176. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000086",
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

## 177. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 9,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 87,
  "qr": "CW-cf4463a3cda57c2e497299f6-b084f4b62f4c9eb1"
}
```

## 178. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000087",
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

## 179. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 88,
  "qr": "CW-3e36f89ff27643be0286b3b9-219bd06e72077053"
}
```

## 180. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000088",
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

## 181. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 89,
  "qr": "CW-91ad119e7f5d2dd1dc32f48f-b168eea8501c7193"
}
```

## 182. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000089",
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

## 183. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 10,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 90,
  "qr": "CW-d2b136a578c99e902bc3ab40-fefed7d85ceb89f8"
}
```

## 184. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000090",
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

## 185. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 91,
  "qr": "CW-81026f5dbe7b2c8e0fb09304-1f6dc4b4bcbaf43e"
}
```

## 186. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000091",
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

## 187. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 92,
  "qr": "CW-25e7c1f03c8ad270455e9563-e52a14d9fdeb889c"
}
```

## 188. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000092",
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

## 189. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 11,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 93,
  "qr": "CW-61e58f6758d6f579d1d4fecf-a9e26f5ae56cccd5"
}
```

## 190. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000093",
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

## 191. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 94,
  "qr": "CW-84b8229492bd3dbdfc9fc147-db6219ed638f422f"
}
```

## 192. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000094",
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

## 193. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 95,
  "qr": "CW-6f9368059bcedf0ce6f2f4b8-a061d6347ed81313"
}
```

## 194. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000095",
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

## 195. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 12,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 3
}
```

Respuesta:

```json
{
  "id": 96,
  "qr": "CW-ad812dab348b764c4ff80a0a-3d0fb59cbe8572b5"
}
```

## 196. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000096",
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

## 197. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 1
}
```

Respuesta:

```json
{
  "id": 97,
  "qr": "CW-a3e17f3a772893d690839bcc-3f64cbdfb5702986"
}
```

## 198. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000097",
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

## 199. POST /api/client/reservations → 201

Petición:

```json
{
  "date": "2026-12-19",
  "hour": 15,
  "vehicle": "Sedán",
  "package": "Básico",
  "washerId": 2
}
```

Respuesta:

```json
{
  "id": 98,
  "qr": "CW-a23b9d764d3faf60d3f77d42-a2d2f17ee6732406"
}
```

## 200. POST /api/client/login → 200

Petición:

```json
{
  "docType": "DNI",
  "docNumber": "72000098",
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

