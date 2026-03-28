# Quick Curl Reference - Auth & Customer APIs

## Setup Instructions
1. Start the server: `npm run start:dev`
2. Confirm it's running on `http://localhost:3001`

---

## 1️⃣ CREATE CUSTOMER (No Auth)
```bash
curl -X POST http://localhost:3001/customers \
  -H "Content-Type: application/json" \
  -d '{
    "civilite":"Mr",
    "nom":"Dupont",
    "prenom":"Jean",
    "email":"jean@example.com",
    "password":"SecurePass123"
  }'
```

---

## 2️⃣ LOGIN
```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"jean@example.com",
    "password":"SecurePass123"
  }'
```
**Response includes `accessToken` and `refreshToken`**

---

## 3️⃣ GET ALL CUSTOMERS (With Token)
```bash
curl -X GET "http://localhost:3001/customers?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 4️⃣ GET CUSTOMER BY ID (With Token)
```bash
curl -X GET http://localhost:3001/customers/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## TICKET API ENDPOINTS

### Valid Enum Values:
- **Priorité**: `Basse`, `Moyenne`, `Haute`, `Critique`
- **Impact**: `Faible`, `Moyen`, `Élevé`, `Critique`
- **Status**: `Ouvert`, `Fermé`, `En Attente`, `En Cours`

---

## 5️⃣ CREATE TICKET WITH FILE UPLOAD
```bash
# Create multipart form data with file
curl -X POST http://localhost:3001/tickets \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -F "poste=IT Department" \
  -F "type=Bug" \
  -F "priorite=Haute" \
  -F "impact=Élevé" \
  -F "sujet=Database Connection Issue" \
  -F "description=The application is experiencing database connection timeouts in production" \
  -F "piece_jointe=@/path/to/your/file.png"
```

**Or without file:**
```bash
curl -X POST http://localhost:3001/tickets \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "poste": "IT Department",
    "type": "Bug",
    "priorite": "Haute",
    "impact": "Élevé",
    "sujet": "Database Connection Issue",
    "description": "The application is experiencing database connection timeouts in production"
  }'
```

---

## 6️⃣ GET ALL TICKETS
```bash
curl -X GET "http://localhost:3001/tickets?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 7️⃣ GET TICKET BY ID
```bash
curl -X GET http://localhost:3001/tickets/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 8️⃣ SEARCH TICKETS
```bash
curl -X GET "http://localhost:3001/tickets/search?q=database&page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 9️⃣ GET TICKETS BY STATUS
```bash
curl -X GET "http://localhost:3001/tickets/status/Ouvert?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 🔟 GET TICKETS BY PRIORITY
```bash
curl -X GET "http://localhost:3001/tickets/priorite/Haute?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 1️⃣1️⃣ UPDATE TICKET WITH FILE
```bash
# Update with new file
curl -X PATCH http://localhost:3001/tickets/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -F "status=En Attente" \
  -F "priorite=Critique" \
  -F "sujet=Updated Subject" \
  -F "piece_jointe=@/path/to/new/file.pdf"
```

**Or without file:**
```bash
curl -X PATCH http://localhost:3001/tickets/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "status": "En Attente",
    "priorite": "Critique",
    "sujet": "Updated Subject"
  }'
```

---

## 1️⃣2️⃣ DELETE TICKET
```bash
curl -X DELETE http://localhost:3001/tickets/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## File Upload Details:
- Files are stored in `uploads/tickets/` directory with unique filenames
- File field name must be `piece_jointe`
- File upload is optional for both create and update operations
- When updating, new file replaces old file automatically
- Filenames are generated as: `{timestamp}-{uuid}-{originalFilename}`

---

## 5️⃣ SEARCH CUSTOMERS (With Token)
```bash
curl -X GET "http://localhost:3001/customers/search?q=Dupont&page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 6️⃣ UPDATE CUSTOMER (With Token)
```bash
curl -X PATCH http://localhost:3001/customers/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "ville":"Lyon",
    "telephone":"0687654321"
  }'
```

---

## 7️⃣ DELETE CUSTOMER (With Token)
```bash
curl -X DELETE http://localhost:3001/customers/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 8️⃣ REFRESH ACCESS TOKEN
```bash
curl -X POST http://localhost:3001/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken":"YOUR_REFRESH_TOKEN"
  }'
```

---

## 🔑 How to Get Access Token

1. **Create a Customer:**
   ```bash
   curl -X POST http://localhost:3001/customers \
     -H "Content-Type: application/json" \
     -d '{"civilite":"Mr","nom":"Test","prenom":"User","email":"test@example.com","password":"Pass123"}'
   ```

2. **Login:**
   ```bash
   curl -X POST http://localhost:3001/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"Pass123"}'
   ```

3. **Copy the `accessToken` from response**

4. **Use it for protected endpoints:**
   ```bash
   curl -X GET http://localhost:3001/customers/1 \
     -H "Authorization: Bearer ACCESS_TOKEN_HERE"
   ```

---

## Protected vs Unprotected Endpoints

### ✅ No Auth Required:
- `POST /customers` - Create customer
- `POST /auth/login` - Login
- `POST /auth/refresh` - Refresh token

### 🔒 Auth Required (Bearer Token):
- `GET /customers` - Get all customers
- `GET /customers/:id` - Get customer by ID
- `GET /customers/search?q=...` - Search customers
- `PATCH /customers/:id` - Update customer
- `DELETE /customers/:id` - Delete customer

---

## Token Format
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJqZWFuQGV4YW1wbGUuY29tIiwiaWF0IjoxNjc2NTAwMDAwLCJleHAiOjE2NzY1MDA5MDB9.xxxxx
```

---

## Error: 401 Unauthorized
**Cause**: Token missing or invalid
**Solution**: 
1. Login with `/auth/login`
2. Copy the `accessToken`
3. Add to header: `Authorization: Bearer YOUR_TOKEN`

---

## Token Expiry
- **Access Token**: 15 minutes
- **Refresh Token**: 7 days

Use `/auth/refresh` with your `refreshToken` to get a new access token.
