# Customer API Testing Guide

## Setup

The project is currently running on `http://localhost:3000`

### Running API Tests

#### Option 1: Automated Tests (Node.js)
```bash
npm run test:api
```

#### Option 2: Manual Testing with curl

## API Endpoints

### 1. Create Customer (POST)
```bash
curl -X POST http://localhost:3000/customers \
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

**Response (201 Created):**
```json
{
  "id": 1,
  "message": "Customer created successfully",
  "civilite": "Mr",
  "nom": "Dupont",
  "prenom": "Jean",
  "email": "jean.dupont@example.com",
  ...
}
```

---

### 2. Get All Customers (GET)
```bash
curl -X GET "http://localhost:3000/customers?page=1&limit=10" \
  -H "Content-Type: application/json"
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "civilite": "Mr",
      "nom": "Dupont",
      "prenom": "Jean",
      "email": "jean.dupont@example.com",
      ...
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

### 3. Get Customer by ID (GET)
```bash
curl -X GET "http://localhost:3000/customers/1" \
  -H "Content-Type: application/json"
```

**Response (200 OK):**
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

### 4. Update Customer (PATCH)
```bash
curl -X PATCH "http://localhost:3000/customers/1" \
  -H "Content-Type: application/json" \
  -d '{
    "telephone": "0687654321",
    "ville": "Lyon",
    "societe": "Updated Corp Inc",
    "new_password": "NewPassword123"
  }'
```

**Response (200 OK):**
```json
{
  "message": "Customer updated successfully",
  "data": {
    "id": 1,
    "telephone": "0687654321",
    "ville": "Lyon",
    "societe": "Updated Corp Inc",
    ...
  }
}
```

---

### 5. Search Customers (GET)
```bash
curl -X GET "http://localhost:3000/customers/search?q=Dupont&page=1&limit=10" \
  -H "Content-Type: application/json"
```

**Response (200 OK):**
```json
{
  "data": [
    {
      "id": 1,
      "nom": "Dupont",
      "prenom": "Jean",
      "email": "jean.dupont@example.com",
      ...
    }
  ],
  "search": "Dupont",
  "page": 1,
  "limit": 10
}
```

---

### 6. Delete Customer (DELETE)
```bash
curl -X DELETE "http://localhost:3000/customers/1" \
  -H "Content-Type: application/json"
```

**Response (200 OK):**
```json
{
  "message": "Customer deleted successfully",
  "id": 1
}
```

---

## Testing Steps

1. **Start the server:**
   ```bash
   npm run start:dev
   ```

2. **In a new terminal, run tests:**
   ```bash
   npm run test:api
   ```

3. **Or run individual curl commands** as shown above

## Database Schema

The customers table has the following columns:
- `id` - Auto-increment primary key
- `civilite` - Title (Mr, Ms, Mrs, etc.)
- `nom` - Last name
- `prenom` - First name
- `telephone` - Phone number
- `email` - Email address (unique)
- `adresse` - Address
- `code_postal` - Postal code
- `ville` - City
- `departement` - Department
- `societe` - Company name
- `site_web` - Website URL
- `password_hash` - Hashed password
- `created_at` - Creation timestamp
- `updated_at` - Last update timestamp

## Error Handling

### Email Already Exists
```json
{
  "statusCode": 400,
  "message": "Email already exists"
}
```

### Customer Not Found
```json
{
  "statusCode": 404,
  "message": "Customer not found"
}
```

### Missing Required Fields
```json
{
  "statusCode": 400,
  "message": "Nom, Prenom, and Email are required"
}
```

## Notes

- Passwords are hashed using bcrypt with 10 salt rounds
- Email addresses must be unique
- Pagination default: page 1, limit 10 customers per page
- Search works on: nom (last name), prenom (first name), email
