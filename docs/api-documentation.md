# API Documentation

## Base URL

```
Development: http://localhost:3000
Production: https://certifythem.vercel.app
```

## Authentication

Admin endpoints require authentication via session cookies or JWT tokens.

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

---

## Admin APIs

### 1. Authentication

#### POST `/api/auth/login`

Admin login endpoint.

**Request:**
```json
{
  "email": "admin@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "uuid",
    "email": "admin@example.com",
    "role": "admin"
  },
  "token": "jwt-token"
}
```

**Response (401):**
```json
{
  "success": false,
  "error": "Invalid credentials"
}
```

---

#### POST `/api/auth/logout`

Logout current admin.

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### 2. Event Management

#### GET `/api/events`

Get all events created by the admin.

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "title": "Web Development Workshop",
      "description": "Full-stack training",
      "event_date": "2026-03-15",
      "created_at": "2026-03-01T10:00:00Z",
      "participant_count": 150
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25
  }
}
```

---

#### POST `/api/events`

Create a new event.

**Request:**
```json
{
  "title": "Web Development Workshop",
  "description": "Full-stack development training",
  "event_date": "2026-03-15"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Web Development Workshop",
    "description": "Full-stack development training",
    "event_date": "2026-03-15",
    "created_at": "2026-03-01T10:00:00Z"
  }
}
```

**Response (400):**
```json
{
  "success": false,
  "error": "Title is required"
}
```

---

#### PUT `/api/events/[id]`

Update an existing event.

**Request:**
```json
{
  "title": "Advanced Web Development",
  "description": "Updated description",
  "event_date": "2026-03-20"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "title": "Advanced Web Development",
    "description": "Updated description",
    "event_date": "2026-03-20"
  }
}
```

---

#### DELETE `/api/events/[id]`

Delete an event (cascades to participants and certificates).

**Response (200):**
```json
{
  "success": true,
  "message": "Event deleted successfully"
}
```

---

### 3. Participant Management

#### POST `/api/participants/upload`

Bulk upload participants via CSV/Excel.

**Request (multipart/form-data):**
```
file: participants.csv
event_id: uuid
```

**CSV Format:**
```csv
name,email,cnic
Ahmed Ali,ahmed@example.com,12345-6789012-3
Sara Khan,sara@example.com,98765-4321098-7
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "total": 150,
    "inserted": 148,
    "duplicates": 2,
    "errors": []
  }
}
```

**Response (400):**
```json
{
  "success": false,
  "error": "Invalid file format",
  "details": [
    {
      "row": 5,
      "error": "Invalid CNIC format"
    }
  ]
}
```

---

#### GET `/api/participants`

Get participants for an event.

**Query Parameters:**
- `event_id` (required): Event UUID
- `page` (optional): Page number
- `limit` (optional): Items per page

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "name": "Ahmed Ali",
      "email": "ahmed@example.com",
      "cnic": "12345-6789012-3",
      "event_id": "uuid",
      "has_certificate": true
    }
  ]
}
```

---

### 4. Certificate Management

#### POST `/api/certificates/generate`

Generate certificates for all participants of an event.

**Request:**
```json
{
  "event_id": "uuid"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "generated": 148,
    "event_id": "uuid"
  }
}
```

---

#### GET `/api/admin/dashboard`

Get admin dashboard statistics.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "total_events": 25,
    "total_participants": 3500,
    "total_certificates": 3450,
    "recent_events": [
      {
        "id": "uuid",
        "title": "Web Development Workshop",
        "participant_count": 150,
        "event_date": "2026-03-15"
      }
    ]
  }
}
```

---

## Public APIs

### 5. Certificate Search

#### GET `/api/search`

Search for certificate by CNIC or email.

**Query Parameters:**
- `query` (required): CNIC or email
- `type` (optional): "cnic" or "email" (auto-detected if not provided)

**Response (200) - Found:**
```json
{
  "success": true,
  "data": {
    "participant": {
      "name": "Ahmed Ali",
      "email": "ahmed@example.com",
      "cnic_masked": "XXXXX-XXXX012-3"
    },
    "event": {
      "title": "Web Development Workshop",
      "event_date": "2026-03-15"
    },
    "certificate": {
      "certificate_id": "CERT-2026-ABC123",
      "issued_at": "2026-03-16T10:00:00Z"
    }
  }
}
```

**Response (404) - Not Found:**
```json
{
  "success": false,
  "error": "No certificate found",
  "message": "Please check your CNIC or email and try again"
}
```

**Response (429) - Rate Limited:**
```json
{
  "success": false,
  "error": "Too many requests",
  "message": "Please try again in 60 seconds"
}
```

---

### 6. Certificate Download

#### GET `/api/certificate/[certificate_id]`

Generate and download certificate PDF.

**Response (200):**
- Content-Type: `application/pdf`
- Content-Disposition: `attachment; filename="certificate-CERT-2026-ABC123.pdf"`
- Binary PDF data

**Response (404):**
```json
{
  "success": false,
  "error": "Certificate not found"
}
```

---

### 7. Certificate Verification (QR Code)

#### GET `/api/verify/[certificate_id]`

Verify certificate authenticity via QR code scan.

**Response (200) - Valid:**
```json
{
  "success": true,
  "valid": true,
  "data": {
    "certificate_id": "CERT-2026-ABC123",
    "participant_name": "Ahmed Ali",
    "event_title": "Web Development Workshop",
    "event_date": "2026-03-15",
    "issued_at": "2026-03-16T10:00:00Z",
    "verified_at": "2026-03-30T14:30:00Z"
  }
}
```

**Response (404) - Invalid:**
```json
{
  "success": false,
  "valid": false,
  "error": "Certificate not found",
  "message": "This certificate ID does not exist in our system"
}
```

---

## Error Codes

| Code | Description |
|------|-------------|
| 200  | Success |
| 201  | Created |
| 400  | Bad Request (validation error) |
| 401  | Unauthorized (authentication required) |
| 403  | Forbidden (insufficient permissions) |
| 404  | Not Found |
| 429  | Too Many Requests (rate limited) |
| 500  | Internal Server Error |

---

## Rate Limiting

- Search API: 10 requests per minute per IP
- Verification API: 20 requests per minute per IP
- Admin APIs: 100 requests per minute per user

---

## Webhooks (Future)

Planned webhook events:
- `certificate.generated`
- `participant.added`
- `event.created`
