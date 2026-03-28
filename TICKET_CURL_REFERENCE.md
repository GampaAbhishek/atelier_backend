# Quick Ticket API CURL Reference

## Prerequisites
1. Start server: `npm run start:dev`
2. Login first to get tokens from `/auth/login`
3. Replace `YOUR_ACCESS_TOKEN` with actual token from login response

---

## Valid Enum Values:
- **Priorite**: `Basse`, `Moyenne`, `Haute`, `Critique`
- **Impact**: `Faible`, `Moyen`, `Élevé`, `Critique`
- **Status**: `Ouvert`, `Fermé`, `En Attente`, `En Cours`

---

## 1️⃣ CREATE TICKET WITH FILE UPLOAD

### With File:
```bash
curl -X POST http://localhost:3001/tickets \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -F "poste=IT Department" \
  -F "type=Bug" \
  -F "priorite=Haute" \
  -F "impact=Élevé" \
  -F "sujet=Database Connection Issue" \
  -F "description=The application is experiencing database connection timeouts in production" \
  -F "piece_jointe=@/path/to/screenshot.png"
```

### Without File (JSON):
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

## 2️⃣ GET ALL TICKETS
```bash
curl -X GET "http://localhost:3001/tickets?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 3️⃣ GET TICKET BY ID
```bash
curl -X GET http://localhost:3001/tickets/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 4️⃣ SEARCH TICKETS
```bash
curl -X GET "http://localhost:3001/tickets/search?q=database&page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 5️⃣ GET TICKETS BY STATUS
```bash
curl -X GET "http://localhost:3001/tickets/status/Ouvert?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 6️⃣ GET TICKETS BY PRIORITY
```bash
curl -X GET "http://localhost:3001/tickets/priorite/Haute?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 7️⃣ UPDATE TICKET WITH FILE

### Update with New File:
```bash
curl -X PATCH http://localhost:3001/tickets/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -F "status=En Attente" \
  -F "priorite=Critique" \
  -F "sujet=Updated Subject" \
  -F "piece_jointe=@/path/to/new/file.pdf"
```

### Update without File (JSON):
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

## 8️⃣ DELETE TICKET
```bash
curl -X DELETE http://localhost:3001/tickets/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## File Upload Information:
- **Location**: Files stored in `uploads/tickets/` directory
- **Field Name**: Must be `piece_jointe` for file uploads
- **Optional**: File upload is optional for create and update
- **Filename Format**: `{timestamp}-{uuid}-{originalFilename}`
- **Auto-Replace**: Updating a ticket with new file automatically deletes old file
- **Supported**: Any file type (provide appropriate file on your system)

---

## Testing Workflow:

1. Create customer and login:
```bash
curl -X POST http://localhost:3001/customers -H "Content-Type: application/json" -d '{"civilite":"Mr","nom":"Test","prenom":"User","email":"test@example.com","password":"Pass123456"}'

curl -X POST http://localhost:3001/auth/login -H "Content-Type: application/json" -d '{"email":"test@example.com","password":"Pass123456"}'
```

2. Copy the `accessToken` and use in ticket endpoints

3. Create ticket with file:
```bash
curl -X POST http://localhost:3001/tickets \
  -H "Authorization: Bearer <YOUR_TOKEN>" \
  -F "poste=Support" \
  -F "type=Feature" \
  -F "priorite=Basse" \
  -F "impact=Faible" \
  -F "sujet=New Help Section" \
  -F "description=We need to add a comprehensive help section to guide new users through the system" \
  -F "piece_jointe=@document.pdf"
```

4. Verify file was uploaded by fetching ticket details
5. Update ticket with different file or just data
6. Delete when done
```

---

## 8️⃣ DELETE TICKET
```bash
curl -X DELETE http://localhost:3001/tickets/1 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

---

## 📋 Complete Testing Workflow

```bash
# 1. Create a ticket
TICKET_ID=$(curl -s -X POST http://localhost:3001/tickets \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{...}' | jq '.id')

# 2. Get the ticket
curl -X GET http://localhost:3001/tickets/$TICKET_ID \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"

# 3. Update the ticket
curl -X PATCH http://localhost:3001/tickets/$TICKET_ID \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{...}'

# 4. Search tickets
curl -X GET "http://localhost:3001/tickets/search?q=issue" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"

# 5. Delete the ticket
curl -X DELETE http://localhost:3001/tickets/$TICKET_ID \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```
