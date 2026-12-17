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
  "qr": "CW-ca124095e75fbe600d84a43c-70d1f07da114e0ee"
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
  "qr": "CW-d88e74c2d08503d45694ab4b-3ff8e023f91e063b"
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
  "qr": "CW-851c30a2eb799faf2122a7c8-56c3a53673cadb48"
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
  "qr": "CW-332bfb85f24d690c37372f9c-b4953ecada587cd9"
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
  "qr": "CW-dc6e17e69eb5c4e9fcf8c4a0-fbdea0cbbbe0ac3f"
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
  "qr": "CW-d8571506ee7f135b6207953e-595f1543dc50cb20"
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
  "qr": "CW-9d049a0f16d632edcae9bd8e-7a5a72a90900da8c"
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
  "qr": "CW-ae8b2329d88a9439f7913ae9-b85f9421d0ac5d61"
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
  "qr": "CW-56e6a70bace42c8fd0f30435-5069218e0a3062d6"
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
  "qr": "CW-ee280f61dd0daafc6a9cab73-aada3ef372ca4a8e"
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
  "qr": "CW-a0264a383b6a6a16f5d52f37-1f51141e1a7d85d1"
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
  "qr": "CW-878adacb93f6e95a74598e64-cb94c0f0a8b6e74a"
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
  "qr": "CW-1af77fd8c70b640b003cf3cb-bcab70548e480256"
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
  "qr": "CW-c35b6e80ce685f1736ea9ec1-81ab0f79f2f9ddbf"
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
  "qr": "CW-8551cc8b12b040b88e78dec3-c60a9d940058a806"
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
  "qr": "CW-43d2ceb43bd002bcace1d6e8-4c5c66fd3de6e18e"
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
  "qr": "CW-9df9cd784aa032a835e51ade-190e2dba0e7b86f9"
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
  "qr": "CW-60d6ba60d5d7c665105c948f-cd8d9552e3aabe04"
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
  "qr": "CW-b3f32a1eefb3ca9fb7c278d3-bdb89c41d2913f85"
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
  "qr": "CW-585fcf68f4126ed46af2efe7-bf17059ea63e48fb"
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
  "qr": "CW-d96e4d4ee3f7a5e75dc696b1-ac75ea27f1fe2d09"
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
  "qr": "CW-901bb362a1944b2e3e94c8b4-c51da6f04a502e84"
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
  "qr": "CW-def91bc9375b9190f18f6a7c-4216385fd33d3f6b"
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
  "qr": "CW-20426cfa7c67d93183c5b1db-f1b8e34f1b25a329"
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
  "qr": "CW-7f432f984c6b973b5f632c2b-5a264b5c402b332d"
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
  "qr": "CW-4c97b0412f34707907620703-6dc09b43253af923"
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
  "qr": "CW-bbe9bdbec8b63a417dd96ecc-db33dd5d7561902c"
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
  "qr": "CW-f01e21f9e687760a1cd19850-c68214ee9f752e0f"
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
  "qr": "CW-48ec3b6f2018c84dd3cd6f7f-6fff98ddfb8e4ee6"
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
  "qr": "CW-8f5ff2e0fb6010c2c9cb2422-e71e24f2f831ff3c"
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
  "qr": "CW-748beb1a9cb890a7118b6a50-c0eda600fb68e1d6"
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
  "qr": "CW-190e57625e810f349bb68021-d9f254032505adae"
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
  "qr": "CW-62be9fa62dc7016ddd5b6255-51adcd43ba39ccad"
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
  "qr": "CW-f14cc1375ad1026f4664d8fe-2bf21a38e25f2447"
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
  "qr": "CW-6af65d0e2fbd82c5dc5b9792-88eb56c4593c1455"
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
  "qr": "CW-6b0049d880a6e408593218bd-997ac6a010ad4e14"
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
  "qr": "CW-fdd4f1a3c2a172d0fc81b098-16701176d481774c"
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
  "qr": "CW-c47ca7cb6d1aa1f4fbf298f6-c6f9b1eda8ddcda5"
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
  "qr": "CW-2610c3beecc48b496e1c5fb5-c6bc1cec9981cacd"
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
  "qr": "CW-1c14b8bf62ff044bdda7e0b9-5bd37de7273ada33"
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
  "qr": "CW-4083a5c9747e1ec7c0dd98e1-96cd09aeda014edf"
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
  "qr": "CW-8fb168cd9fa83b5515288138-4bfa07b2aeb007dc"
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
  "qr": "CW-7cee81f9a64df17d0a4de77d-465d94c7d824640a"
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
  "qr": "CW-253af0d057d6e8602cf8f1d6-385e2212f1c0f66d"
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
  "qr": "CW-55251bb2cecd65aab4be9e96-29c932eab5b809c9"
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
  "qr": "CW-6582248c9f93dbb57ef7f5d6-d5a17247670aedaf"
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
  "qr": "CW-6ec4cbada312e7ec64bec7c3-33c20b9b515f4da0"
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
  "qr": "CW-fa4dc448a55e56a1058eba03-15ca74dd08ffb9e7"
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
  "qr": "CW-dcdd6fbb9dae928cdfd06c4c-ab9601ea57896da2"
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
  "qr": "CW-03166776e6c4f36f268abafe-744edbae0d1c90f3"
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
  "qr": "CW-b10b5fe3d62494d8d16796a0-30c5c73949604a9f"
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
  "qr": "CW-147092057f686071e284f482-5f6dce86bab67b19"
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
  "qr": "CW-b7617734115af876610bb1d8-b2569d1a9d4e7e97"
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
  "qr": "CW-18ed247383ce2cebd09cdee5-7427b4d92c5b6598"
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
  "qr": "CW-8ef3aaa9b3cb0d27682cfb0f-e946314f6114f997"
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
  "qr": "CW-b2c01d07246f72bbf363d7c2-97efd600706a6ff1"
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
  "qr": "CW-0642455caf63de73b490abfe-ec5c0852f212c830"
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
  "qr": "CW-5cec6bb7112fb5c73996923f-d1bf941c73f08d6d"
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
  "qr": "CW-8cb8be01d417f26672571c62-82d37df6c6b001ef"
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
  "qr": "CW-e5cdbab95acc4cddd3f066c9-178c920701635152"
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
  "qr": "CW-30e58b12aabf52cfa35a64ed-57a238a3f7c6c262"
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
  "qr": "CW-3d444fdc4b5a2f1e4b195e90-d84cc079899897ab"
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
  "qr": "CW-5f83612e9c9668501ee33861-cd77d805271b9c8a"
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
  "qr": "CW-98a14296eb234d4c430066d3-65ffe41d7eae8737"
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
  "qr": "CW-eabc03d06c56ff21108bfbac-414ebe7bd8cb0533"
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
  "qr": "CW-4ea8b73e98ae24279a23acba-eb167453e47c72d8"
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
  "qr": "CW-ab638d53074577cdb46eb258-bac9b257380d83d5"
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
  "qr": "CW-d7f1c04e79f5d96a587e7274-37d9f1e9347be4c2"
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
  "qr": "CW-d19822780df7930107c221f9-37648207bfc223ff"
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
  "qr": "CW-8aea628c353a54c4d75eb8cc-8c7180d228f94b3a"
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
  "qr": "CW-28d12b31f14cd5b32f2560a8-3c6d316db3d98d6e"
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
  "qr": "CW-0e5169cf426be79fca836a69-d255cfcc644831b5"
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
  "qr": "CW-48b2ee7d921ed7597a1b7ce9-4cc80fa85217912d"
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
  "qr": "CW-27df4b878c6e8f4943e8b997-825c8a334ef951de"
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
  "qr": "CW-981ceab523257ab6e66516d3-c888347f001c0182"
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
  "qr": "CW-2ad852361d0c55846d10d2a7-243dec44dd9a7bf9"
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
  "qr": "CW-df229ce611646b6af0d9869a-cb98c72daf1dfd04"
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
  "qr": "CW-e42d8e89d34c10ff3fc499d7-2d3be26ea57a64af"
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
  "qr": "CW-715bd121736e5f5884eb62cf-2a057725b1acf216"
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
  "qr": "CW-a241a47092ec442993c404af-40a6e51f432c28a2"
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
  "qr": "CW-f2c88808d439c486b63480dc-30e8fd75431fc77d"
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
  "qr": "CW-7e854b0052126e7cb5ac3d4f-0f0db8ed95d6081f"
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
  "qr": "CW-4408f91fbd6c9687c8db6355-19b353fa7787bff0"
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
  "qr": "CW-3d808d0c7051268f199b82fb-1152300fe5c9c92c"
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
  "qr": "CW-150406c965835b8b46f7b2f3-a17886054ebf9007"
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
  "qr": "CW-8a769f3a82a50f1829e52cf2-40c3b3ca8436d316"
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
  "qr": "CW-1ee7137b818ab21805241f43-5405d92467776378"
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
  "qr": "CW-647fbdd9d0493cd93399950a-2cd5ceba46667277"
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
  "qr": "CW-fb191463ce37b05998c3ce04-cb007decb4d228aa"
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
  "qr": "CW-887c40a1eb83daecad5fb76f-b30d777821810c0f"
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
  "qr": "CW-5608ddec28321f422454950f-03192770bc84f0b8"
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
  "qr": "CW-e206024e88ed2a3e6ab503ee-332018014ee6e92d"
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
  "qr": "CW-c13dd0beb3b3d3def4ca407d-212c698d8264f9af"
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
  "qr": "CW-c22a56dda3354791887e9a4b-4a3f7ace967d07af"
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
  "qr": "CW-3e7280a9032c539114dc77f6-22f8091956391ce6"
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
  "qr": "CW-eeae9bd5448f7e9226af3616-471db851856c9ddd"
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
  "qr": "CW-491cc2a903991cd509a0349d-210449c8783ba3d9"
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
  "qr": "CW-67fe650777de7c7678f0ab9e-d727135318f918b1"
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

