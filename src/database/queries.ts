// Customer Table Queries

export const customerQueries = {
  // Create table if not exists
  CREATE_TABLE: `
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
  `,

  // Get all customers with pagination
  GET_ALL_CUSTOMERS: `
    SELECT * FROM customers 
    ORDER BY created_at DESC 
    LIMIT ? OFFSET ?
  `,

  // Get customer by ID
  GET_CUSTOMER_BY_ID: `
    SELECT * FROM customers WHERE id = ?
  `,

  // Get customer by email
  GET_CUSTOMER_BY_EMAIL: `
    SELECT * FROM customers WHERE email = ?
  `,

  // Create new customer
  CREATE_CUSTOMER: `
    INSERT INTO customers 
    (civilite, nom, prenom, telephone, email, adresse, code_postal, ville, departement, societe, site_web, password_hash)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `,

  // Update customer (PATCH)
  UPDATE_CUSTOMER: `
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
  `,

  // Update customer password
  UPDATE_PASSWORD: `
    UPDATE customers 
    SET password_hash = ? 
    WHERE id = ?
  `,

  // Delete customer
  DELETE_CUSTOMER: `
    DELETE FROM customers WHERE id = ?
  `,

  // Get total count of customers
  GET_CUSTOMERS_COUNT: `
    SELECT COUNT(*) as total FROM customers
  `,

  // Search customers by name or email
  SEARCH_CUSTOMERS: `
    SELECT * FROM customers 
    WHERE nom LIKE ? OR prenom LIKE ? OR email LIKE ?
    LIMIT ? OFFSET ?
  `,
};
