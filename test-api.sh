#!/bin/bash

# Customer API Test Suite
# Test all endpoints: GET, POST, PATCH, DELETE

BASE_URL="http://localhost:3000"

echo "=========================================="
echo "Testing Customer API"
echo "=========================================="
echo ""

# 1. GET ALL CUSTOMERS
echo "1. GET ALL CUSTOMERS"
echo "-------------------------------------------"
curl -X GET "$BASE_URL/customers?page=1&limit=10" \
  -H "Content-Type: application/json" \
  -v
echo ""
echo ""

# 2. CREATE CUSTOMER
echo "2. CREATE CUSTOMER"
echo "-------------------------------------------"
CREATED_ID=$(curl -s -X POST "$BASE_URL/customers" \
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
  }' | grep -o '"id":[0-9]*' | grep -o '[0-9]*')

echo "Created customer with ID: $CREATED_ID"
echo ""

# 3. GET CUSTOMER BY ID
echo "3. GET CUSTOMER BY ID"
echo "-------------------------------------------"
curl -X GET "$BASE_URL/customers/$CREATED_ID" \
  -H "Content-Type: application/json" \
  -v
echo ""
echo ""

# 4. UPDATE CUSTOMER (PATCH)
echo "4. UPDATE CUSTOMER (PATCH)"
echo "-------------------------------------------"
curl -X PATCH "$BASE_URL/customers/$CREATED_ID" \
  -H "Content-Type: application/json" \
  -d '{
    "telephone": "0687654321",
    "ville": "Lyon",
    "societe": "Updated Corp"
  }' \
  -v
echo ""
echo ""

# 5. SEARCH CUSTOMERS
echo "5. SEARCH CUSTOMERS"
echo "-------------------------------------------"
curl -X GET "$BASE_URL/customers/search?q=Dupont&page=1&limit=10" \
  -H "Content-Type: application/json" \
  -v
echo ""
echo ""

# 6. DELETE CUSTOMER
echo "6. DELETE CUSTOMER"
echo "-------------------------------------------"
curl -X DELETE "$BASE_URL/customers/$CREATED_ID" \
  -H "Content-Type: application/json" \
  -v
echo ""
echo ""

echo "=========================================="
echo "All tests completed!"
echo "=========================================="
