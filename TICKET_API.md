# Ticket API Documentation

## Base URL
```
http://localhost:3001
```

---

## 🎫 Ticket Endpoints (Auth Required)

### 1. Create Ticket (POST)
**Endpoint:** `POST /tickets`

**Description:** Create a new support ticket

**Request Body:**
```json
{
  "poste": "IT Department",
  "type": "Bug",
  "priorite": "Haute",
  "impact": "Élevé",
  "sujet": "Database Connection Issue",
  "description": "The application is experiencing database connection timeouts in production environment",
  "piece_jointe": "screenshot.png"
}
```

**Valid Values:**
- `priorite`: Basse, Moyenne, Haute, Critique
- `impact`: Faible, Moyen, Élevé, Critique
- `status`: Ouvert, Fermé, En Attente, En Cours

**Response (201):**
```json
{
  "id": 1,
  "message": "Ticket created successfully",
  "sujet": "Database Connection Issue"
}
```

---

### 2. Get All Tickets (GET)
**Endpoint:** `GET /tickets?page=1&limit=10`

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
      "poste": "IT Department",
      "type": "Bug",
      "priorite": "Haute",
      "impact": "Élevé",
      "sujet": "Database Connection Issue",
      "description": "The application is experiencing database connection timeouts in production environment",
      "piece_jointe": "screenshot.png",
      "status": "En Cours",
      "created_at": "2026-03-15T10:30:00.000Z",
      "updated_at": "2026-03-15T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

---

### 3. Get Ticket by ID (GET)
**Endpoint:** `GET /tickets/:id`

**Header:**
```
Authorization: Bearer {accessToken}
```

**Response (200):**
```json
{
  "id": 1,
  "poste": "IT Department",
  "type": "Bug",
  "priorite": "Haute",
  "impact": "Élevé",
  "sujet": "Database Connection Issue",
  "description": "The application is experiencing database connection timeouts in production environment",
  "piece_jointe": "screenshot.png",
  "status": "En Cours",
  "created_at": "2026-03-15T10:30:00.000Z",
  "updated_at": "2026-03-15T10:30:00.000Z"
}
```

---

### 4. Search Tickets (GET)
**Endpoint:** `GET /tickets/search?q=database&page=1&limit=10`

**Header:**
```
Authorization: Bearer {accessToken}
```

**Response (200):**
```json
{
  "data": [...],
  "search": "database",
  "page": 1,
  "limit": 10
}
```

---

### 5. Get Tickets by Status (GET)
**Endpoint:** `GET /tickets/status/:status?page=1&limit=10`

**Valid Status Values:** Ouvert, Fermé, En Attente, En Cours

### 6. Ticket Timer (GET)
**Endpoint:** `GET /tickets/:id/timer`

Response:
- `status`: `not_started` / `running` / `ended`
- `timerStartedAt`: timestamp or null
- `timerEndedAt`: timestamp or null
- `elapsedSeconds`: number (optional)

### 7. Toggle Ticket Timer (PATCH)
**Endpoint:** `PATCH /tickets/:id/timer`

Behavior:
- If timer is not started or already ended -> start timer (`status` set `En Cours`, `timer_started_at` set now)
- If timer is running -> stop timer (`status` set `Fermé`, `timer_ended_at` set now)

**Header:**
```
Authorization: Bearer {accessToken}
```

**Response (200):**
```json
{
  "data": [...],
  "status": "Ouvert",
  "page": 1,
  "limit": 10
}
```

---

### 6. Get Tickets by Priority (GET)
**Endpoint:** `GET /tickets/priorite/:priorite?page=1&limit=10`

**Valid Priority Values:** Basse, Moyenne, Haute, Critique

**Header:**
```
Authorization: Bearer {accessToken}
```

**Response (200):**
```json
{
  "data": [...],
  "priorite": "Haute",
  "page": 1,
  "limit": 10
}
```

---

### 7. Update Ticket (PATCH)
**Endpoint:** `PATCH /tickets/:id`

**Header:**
```
Authorization: Bearer {accessToken}
Content-Type: application/json
```

**Request Body (all fields optional):**
```json
{
  "sujet": "Updated Subject",
  "description": "Updated description with more details",
  "status": "En Attente",
  "priorite": "Critique"
}
```

**Response (200):**
```json
{
  "message": "Ticket updated successfully",
  "data": {
    "id": 1,
    "poste": "IT Department",
    "type": "Bug",
    "priorite": "Critique",
    "impact": "Élevé",
    "sujet": "Updated Subject",
    "description": "Updated description with more details",
    "piece_jointe": "screenshot.png",
    "status": "En Attente",
    "created_at": "2026-03-15T10:30:00.000Z",
    "updated_at": "2026-03-15T11:00:00.000Z"
  }
}
```

---

### 8. Delete Ticket (DELETE)
**Endpoint:** `DELETE /tickets/:id`

**Header:**
```
Authorization: Bearer {accessToken}
```

**Response (200):**
```json
{
  "message": "Ticket deleted successfully",
  "id": 1
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Sujet must be at least 5 characters",
  "error": "Bad Request",
  "statusCode": 400
}
```

### 401 Unauthorized
```json
{
  "message": "Unauthorized",
  "error": "Unauthorized",
  "statusCode": 401
}
```

### 404 Not Found
```json
{
  "message": "Ticket not found",
  "error": "Not Found",
  "statusCode": 404
}
```

---

## Quick Testing Tips

1. **Always authenticate first** - Use `/auth/login` to get tokens
2. **Check status values** - Only: Ouvert, Fermé, En Attente, En Cours
3. **Check priority values** - Only: Basse, Moyenne, Haute, Critique
4. **Check impact values** - Only: Faible, Moyen, Élevé, Critique
5. **Pagination**: Default page=1, limit=10
6. **Search**: Searches in sujet, description, and poste fields
