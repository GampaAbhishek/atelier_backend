# Database Queries Reference

## 📋 Table of Contents
- [Customer Queries](#customer-queries)
- [Ticket Queries](#ticket-queries)

---

## Customer Queries

### CREATE TABLE
```sql
CREATE TABLE IF NOT EXISTS customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  civilite VARCHAR(50),
  nom VARCHAR(100) NOT NULL,
  prenom VARCHAR(100) NOT NULL,
  telephone VARCHAR(20),
  email VARCHAR(100) UNIQUE,
  adresse VARCHAR(255),
  code_postal VARCHAR(10),
  ville VARCHAR(100),
  departement VARCHAR(100),
  societe VARCHAR(150),
  site_web VARCHAR(255),
  password_hash VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_nom (nom)
)
```

### GET ALL CUSTOMERS (with pagination)
```sql
SELECT * FROM customers 
ORDER BY created_at DESC 
LIMIT ? OFFSET ?
```
**Parameters:** limit, offset

---

### GET CUSTOMER BY ID
```sql
SELECT * FROM customers WHERE id = ?
```
**Parameters:** id

---

### GET CUSTOMER BY EMAIL
```sql
SELECT * FROM customers WHERE email = ?
```
**Parameters:** email

---

### CREATE CUSTOMER
```sql
INSERT INTO customers 
(civilite, nom, prenom, telephone, email, adresse, code_postal, ville, departement, societe, site_web, password_hash)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
```
**Parameters:** civilite, nom, prenom, telephone, email, adresse, code_postal, ville, departement, societe, site_web, password_hash

---

### UPDATE CUSTOMER (partial update with COALESCE)
```sql
UPDATE customers 
SET civilite = COALESCE(?, civilite),
    nom = COALESCE(?, nom),
    prenom = COALESCE(?, prenom),
    telephone = COALESCE(?, telephone),
    email = COALESCE(?, email),
    adresse = COALESCE(?, adresse),
    code_postal = COALESCE(?, code_postal),
    ville = COALESCE(?, ville),
    departement = COALESCE(?, departement),
    societe = COALESCE(?, societe),
    site_web = COALESCE(?, site_web)
WHERE id = ?
```
**Parameters:** civilite, nom, prenom, telephone, email, adresse, code_postal, ville, departement, societe, site_web, id

---

### UPDATE CUSTOMER PASSWORD
```sql
UPDATE customers 
SET password_hash = ? 
WHERE id = ?
```
**Parameters:** password_hash, id

---

### DELETE CUSTOMER
```sql
DELETE FROM customers WHERE id = ?
```
**Parameters:** id

---

### GET TOTAL COUNT OF CUSTOMERS
```sql
SELECT COUNT(*) as total FROM customers
```

---

### SEARCH CUSTOMERS (by name or email)
```sql
SELECT * FROM customers 
WHERE nom LIKE ? OR prenom LIKE ? OR email LIKE ?
LIMIT ? OFFSET ?
```
**Parameters:** nom_search, prenom_search, email_search, limit, offset

---

## 🎟️ Ticket Queries

### CREATE TABLE
```sql
CREATE TABLE IF NOT EXISTS tickets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  poste VARCHAR(100) NOT NULL,
  type VARCHAR(100) NOT NULL,
  priorite ENUM('Basse', 'Moyenne', 'Haute', 'Critique') NOT NULL,
  impact ENUM('Faible', 'Moyen', 'Élevé', 'Critique') NOT NULL,
  sujet VARCHAR(255) NOT NULL,
  description LONGTEXT NOT NULL,
  piece_jointe LONGTEXT,
  customer_id INT,
  status ENUM('Ouvert', 'Fermé', 'En Attente', 'En Cours') DEFAULT 'Ouvert',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id),
  INDEX idx_status (status),
  INDEX idx_priorite (priorite),
  INDEX idx_created_at (created_at),
  INDEX idx_customer_id (customer_id)
)
```

### GET ALL TICKETS (by customer, with pagination)
```sql
SELECT * FROM tickets
WHERE customer_id = ?
ORDER BY created_at ASC
LIMIT ? OFFSET ?
```
**Parameters:** customer_id, limit, offset

---

### GET TICKET BY ID
```sql
SELECT * FROM tickets WHERE id = ?
```
**Parameters:** id

---

### GET TICKETS COUNT (by customer)
```sql
SELECT COUNT(*) as total FROM tickets WHERE customer_id = ?
```
**Parameters:** customer_id

---

### SEARCH TICKETS (by subject, description, or position)
```sql
SELECT * FROM tickets
WHERE sujet LIKE ? OR description LIKE ? OR poste LIKE ?
ORDER BY created_at DESC
LIMIT ? OFFSET ?
```
**Parameters:** sujet_search, description_search, poste_search, limit, offset

---

### CREATE TICKET
```sql
INSERT INTO tickets (poste, type, priorite, impact, sujet, description, piece_jointe, customer_id)
VALUES (?, ?, ?, ?, ?, ?, ?, ?)
```
**Parameters:** poste, type, priorite, impact, sujet, description, piece_jointe, customer_id

---

### UPDATE TICKET (full update)
```sql
UPDATE tickets
SET poste = ?, type = ?, priorite = ?, impact = ?, sujet = ?, description = ?, piece_jointe = ?, status = ?
WHERE id = ?
```
**Parameters:** poste, type, priorite, impact, sujet, description, piece_jointe, status, id

---

### DELETE TICKET
```sql
DELETE FROM tickets WHERE id = ?
```
**Parameters:** id

---

### GET TICKETS BY STATUS (with pagination)
```sql
SELECT * FROM tickets WHERE status = ?
ORDER BY priorite DESC, created_at DESC
LIMIT ? OFFSET ?
```
**Parameters:** status, limit, offset
**Valid Status Values:** `Ouvert`, `Fermé`, `En Attente`, `En Cours`

---

### GET TICKETS BY PRIORITY (with pagination)
```sql
SELECT * FROM tickets WHERE priorite = ?
ORDER BY created_at DESC
LIMIT ? OFFSET ?
```
**Parameters:** priorite, limit, offset
**Valid Priority Values:** `Basse`, `Moyenne`, `Haute`, `Critique`

---

## Enum Constraints

### Ticket Priority (priorite)
- `Basse` (Low)
- `Moyenne` (Medium)
- `Haute` (High)
- `Critique` (Critical)

### Ticket Impact (impact)
- `Faible` (Low)
- `Moyen` (Medium)
- `Élevé` (High)
- `Critique` (Critical)

### Ticket Status (status)
- `Ouvert` (Open)
- `Fermé` (Closed)
- `En Attente` (Pending)
- `En Cours` (In Progress)

---

## Key Relationships

**Foreign Key:** `tickets.customer_id` → `customers.id`

When deleting a customer, associated tickets should be handled according to your cascade rules.

---

## Indexes for Performance

### Customers Table
- `idx_email` - Email lookup optimization
- `idx_nom` - Name search optimization

### Tickets Table
- `idx_status` - Status filtering
- `idx_priorite` - Priority filtering
- `idx_created_at` - Date range queries
- `idx_customer_id` - Customer lookup (Foreign Key)

---

## File Locations

- **Customer Queries:** `src/database/queries.ts`
- **Ticket Queries:** `src/database/ticket.queries.ts`
- **Database Service:** `src/database/database.service.ts`
