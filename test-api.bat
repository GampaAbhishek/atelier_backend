@echo off
REM Customer API Test Suite for Windows

SET BASE_URL=http://localhost:3000

echo.
echo ==========================================
echo Testing Customer API
echo ==========================================
echo.

REM 1. GET ALL CUSTOMERS
echo 1. GET ALL CUSTOMERS
echo -------------------------------------------
curl -X GET "%BASE_URL%/customers?page=1&limit=10" ^
  -H "Content-Type: application/json"
echo.
echo.

REM 2. CREATE CUSTOMER
echo 2. CREATE CUSTOMER
echo -------------------------------------------
curl -X POST "%BASE_URL%/customers" ^
  -H "Content-Type: application/json" ^
  -d "{\"civilite\":\"Mr\",\"nom\":\"Dupont\",\"prenom\":\"Jean\",\"telephone\":\"0612345678\",\"email\":\"jean.dupont@example.com\",\"adresse\":\"123 Rue de Paris\",\"code_postal\":\"75001\",\"ville\":\"Paris\",\"departement\":\"75\",\"societe\":\"Acme Corp\",\"site_web\":\"https://example.com\",\"password\":\"SecurePass123\"}"
echo.
echo.

REM 3. GET CUSTOMER BY ID (assuming ID 1)
echo 3. GET CUSTOMER BY ID
echo -------------------------------------------
curl -X GET "%BASE_URL%/customers/1" ^
  -H "Content-Type: application/json"
echo.
echo.

REM 4. UPDATE CUSTOMER (PATCH)
echo 4. UPDATE CUSTOMER (PATCH)
echo -------------------------------------------
curl -X PATCH "%BASE_URL%/customers/1" ^
  -H "Content-Type: application/json" ^
  -d "{\"telephone\":\"0687654321\",\"ville\":\"Lyon\",\"societe\":\"Updated Corp\"}"
echo.
echo.

REM 5. SEARCH CUSTOMERS
echo 5. SEARCH CUSTOMERS
echo -------------------------------------------
curl -X GET "%BASE_URL%/customers/search?q=Dupont&page=1&limit=10" ^
  -H "Content-Type: application/json"
echo.
echo.

REM 6. DELETE CUSTOMER
echo 6. DELETE CUSTOMER
echo -------------------------------------------
curl -X DELETE "%BASE_URL%/customers/1" ^
  -H "Content-Type: application/json"
echo.
echo.

echo ==========================================
echo All tests completed!
echo ==========================================
