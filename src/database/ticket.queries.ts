export const ticketQueries = {
  CREATE_TABLE: `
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
      timer_started_at DATETIME,
      timer_ended_at DATETIME,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      FOREIGN KEY (customer_id) REFERENCES customers(id),
      INDEX idx_status (status),
      INDEX idx_priorite (priorite),
      INDEX idx_created_at (created_at),
      INDEX idx_customer_id (customer_id)
    )
  `,

  GET_ALL_TICKETS: `
    SELECT * FROM tickets
    WHERE customer_id = ?
    ORDER BY created_at Asc
    LIMIT ? OFFSET ?
  `,

  GET_TICKET_BY_ID: `
    SELECT * FROM tickets WHERE id = ?
  `,

  GET_TICKETS_COUNT: `
    SELECT COUNT(*) as total FROM tickets where customer_id = ?
  `,

  SEARCH_TICKETS: `
    SELECT * FROM tickets
    WHERE sujet LIKE ? OR description LIKE ? OR poste LIKE ?
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
  `,

  CREATE_TICKET: `
    INSERT INTO tickets (poste, type, priorite, impact, sujet, description, piece_jointe, customer_id, timer_started_at, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `,

  UPDATE_TICKET: `
    UPDATE tickets
    SET poste = ?, type = ?, priorite = ?, impact = ?, sujet = ?, description = ?, piece_jointe = ?, status = ?
    WHERE id = ?
  `,

  DELETE_TICKET: `
    DELETE FROM tickets WHERE id = ?
  `,

  GET_TICKETS_BY_STATUS: `
    SELECT * FROM tickets WHERE status = ?
    ORDER BY priorite DESC, created_at DESC
    LIMIT ? OFFSET ?
  `,

  GET_TICKETS_BY_PRIORITE: `
    SELECT * FROM tickets WHERE priorite = ?
    ORDER BY created_at DESC
    LIMIT ? OFFSET ?
  `,

  UPDATE_TICKET_TIMER: `
    UPDATE tickets
    SET timer_started_at = ?, timer_ended_at = ?, status = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `,

  COUNT_OPEN_TICKETS: `
    SELECT COUNT(*) as total FROM tickets WHERE status = 'Ouvert'
  `,

  COUNT_RESOLVED_TICKETS: `
    SELECT COUNT(*) as total FROM tickets WHERE status = 'Fermé'
  `,

  GET_AVERAGE_RESPONSE_TIME: `
    SELECT AVG(
      TIMESTAMPDIFF(SECOND, timer_started_at, COALESCE(timer_ended_at, NOW()))
    ) as average_seconds
    FROM tickets
    WHERE timer_started_at IS NOT NULL
  `,
};
