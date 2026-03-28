# Authentication & Customer API Documentation

## Base URL
```
http://localhost:3001
```

---

## 🔐 Authentication Endpoints (No Auth Required)

### 1. Login (POST)
**Endpoint:** `POST /auth/login`

**Description:** Login with email and password to get access and refresh tokens

**Request Body:**
```json
{
  "email": "jean.dupont@example.com",
  "password": "SecurePass123"
}
```

**Response (200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "customer": {
    "id": 1,
    "email": "jean.dupont@example.com",
    "nom": "Dupont",
    "prenom": "Jean",
    "civilite": "Mr",
    "telephone": "0612345678",
    "ville": "Paris",
    "societe": "Acme Corp"
  }
}
```

**Error Response (401):**
```json
{
  "message": "Invalid email or password",
  "error": "Unauthorized",
  "statusCode": 401
}
```

---

### 2. Refresh Token (POST)
**Endpoint:** `POST /auth/refresh`

**Description:** Get a new access token using refresh token

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response (200):**
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 👥 Customer Endpoints

### 1. Create Customer (POST) - No Auth Required
**Endpoint:** `POST /customers`

**Description:** Create a new customer (no authentication required)

**Request Body:**
```json
{
  "civilite": "Mr",
  "nom": "Dupont",
  "prenom": "Jean",
  "telephone": "0612345678",
  "email": "jean.dupont@example.com",
  "adresse": "123 Rue de Paris",
  "code_postal": "75001",
  "ville": "Paris",
  "departement": "75",
  "societe": "Acme Corp",
  "site_web": "https://example.com",
  "password": "SecurePass123"
}
```

**Response (201):**
```json
{
  "id": 1,
  "message": "Customer created successfully",
  "civilite": "Mr",
  "nom": "Dupont",
  "prenom": "Jean",
  "email": "jean.dupont@example.com"
}
```

---

### 2. Get All Customers (GET) - Auth Required
**Endpoint:** `GET /customers?page=1&limit=10`

**Header:**
```
Authorization: Bearer {accessToken}
```

**Response (200):**
```json
{
  "data": [
    {
      "id": 1,
      "civilite": "Mr",
      "nom": "Dupont",
      "prenom": "Jean",
      "email": "jean.dupont@example.com",
      "telephone": "0612345678",
      "adresse": "123 Rue de Paris",
      "code_postal": "75001",
      "ville": "Paris",
      "departement": "75",
      "societe": "Acme Corp",
      "site_web": "https://example.com",
      "created_at": "2026-03-15T10:30:00.000Z",
      "updated_at": "2026-03-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 1,
    "pages": 1
  }
}
```

---

### 3. Get Customer by ID (GET) - Auth Required
**Endpoint:** `GET /customers/:id`

**Header:**
```
Authorization: Bearer {accessToken}
```

**Response (200):**
```json
{
  "id": 1,
  "civilite": "Mr",
  "nom": "Dupont",
  "prenom": "Jean",
  "telephone": "0612345678",
  "email": "jean.dupont@example.com",
  "adresse": "123 Rue de Paris",
  "code_postal": "75001",
  "ville": "Paris",
  "departement": "75",
  "societe": "Acme Corp",
  "site_web": "https://example.com",
  "created_at": "2026-03-15T10:30:00.000Z",
  "updated_at": "2026-03-15T10:30:00.000Z"
}
```

---

### 4. Search Customers (GET) - Auth Required
**Endpoint:** `GET /customers/search?q=Dupont&page=1&limit=10`

**Header:**
```
Authorization: Bearer {accessToken}
```

**Response (200):**
```json
{
  "data": [
    {
      "id": 1,
      "nom": "Dupont",
      "prenom": "Jean",
      "email": "jean.dupont@example.com",
      "... other fields ..."
    }
  ],
  "search": "Dupont",
  "page": 1,
  "limit": 10
}
```

---

### 5. Update Customer (PATCH) - Auth Required
**Endpoint:** `PATCH /customers/:id`

**Header:**
```
Authorization: Bearer {accessToken}
```

**Request Body (any fields):**
```json
{
  "telephone": "0687654321",
  "ville": "Lyon",
  "societe": "Updated Corp Inc",
  "new_password": "NewPassword456"
}
```

**Response (200):**
```json
{
  "message": "Customer updated successfully",
  "data": {
    "id": 1,
    "... updated fields ..."
  }
}
```

---

### 6. Delete Customer (DELETE) - Auth Required
**Endpoint:** `DELETE /customers/:id`

**Header:**
```
Authorization: Bearer {accessToken}
```

**Response (200):**
```json
{
  "message": "Customer deleted successfully",
  "id": 1
}
```

---

## 📝 Complete CURL Examples

### 1. Create Customer
```bash
curl -X POST http://localhost:3001/customers \
  -H "Content-Type: application/json" \
  -d '{
    "civilite": "Mr",
    "nom": "Dupont",
    "prenom": "Jean",
    "telephone": "0612345678",
    "email": "jean.dupont@example.com",
    "adresse": "123 Rue de Paris",
    "code_postal": "75001",
    "ville": "Paris",
    "departement": "75",
    "societe": "Acme Corp",
    "site_web": "https://example.com",
    "password": "SecurePass123"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "jean.dupont@example.com",
    "password": "SecurePass123"
  }'
```

### 3. Get All Customers (with token)
```bash
curl -X GET "http://localhost:3001/customers?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 4. Get Customer by ID
```bash
curl -X GET http://localhost:3001/customers/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 5. Search Customers
```bash
curl -X GET "http://localhost:3001/customers/search?q=Dupont&page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 6. Update Customer
```bash
curl -X PATCH http://localhost:3001/customers/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "telephone": "0687654321",
    "ville": "Lyon",
    "societe": "Updated Corp Inc"
  }'
```

### 7. Delete Customer
```bash
curl -X DELETE http://localhost:3001/customers/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 8. Refresh Token
```bash
curl -X POST http://localhost:3001/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{
    "refreshToken": "YOUR_REFRESH_TOKEN"
  }'
```

---

## 🔄 Workflow Example

```bash
# 1. Create a customer (no auth needed)
RESPONSE=$(curl -s -X POST http://localhost:3001/customers \
  -H "Content-Type: application/json" \
  -d '{
    "civilite":"Mr",
    "nom":"Test",
    "prenom":"User",
    "email":"test@example.com",
    "password":"Pass123"
  }')

# 2. Login to get tokens
LOGIN=$(curl -s -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email":"test@example.com",
    "password":"Pass123"
  }')

# Extract accessToken from LOGIN response
ACCESS_TOKEN=$(echo $LOGIN | grep -o '"accessToken":"[^"]*' | cut -d'"' -f4)

# 3. Use token to access protected endpoints
curl -X GET http://localhost:3001/customers/1 \
  -H "Authorization: Bearer $ACCESS_TOKEN"

# 4. Refresh your access token when it expires
REFRESH=$(curl -s -X POST http://localhost:3001/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refreshToken":"YOUR_REFRESH_TOKEN"}')
```

---

## ⏱️ Token Expiration

- **Access Token**: Expires in 15 minutes
- **Refresh Token**: Expires in 7 days

When access token expires, use the refresh token to get a new access token.

---

## 🚨 Error Responses

### Unauthorized (401)
```json
{
  "message": "Unauthorized",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### Bad Request (400)
```json
{
  "message": "Email already exists",
  "error": "Bad Request",
  "statusCode": 400
}
```

### Not Found (404)
```json
{
  "message": "Customer not found",
  "error": "Not Found",
  "statusCode": 404
}
```

---

## Security Notes

- All passwords are hashed using bcrypt with 10 salt rounds
- Access tokens contain customer ID and email
- Refresh tokens are valid for 7 days
- Always send tokens in the `Authorization` header as `Bearer {token}`
- Store refresh tokens securely (preferably in httpOnly cookies)
- Change JWT secrets in production environment
