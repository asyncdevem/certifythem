# Database Schema

## Overview

The database uses PostgreSQL via Supabase with four main tables: users, events, participants, and certificates.

## Entity Relationship Diagram

```
┌─────────────┐
│    users    │
└──────┬──────┘
       │
       │ created_by
       │
┌──────▼──────┐
│   events    │
└──────┬──────┘
       │
       │ event_id
       │
┌──────▼──────────┐         ┌──────────────┐
│  participants   ├────────►│ certificates │
└─────────────────┘         └──────────────┘
    participant_id
```

## Tables

### users

Admin users who can create events and manage participants.

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);
```

**Fields:**
- `id`: Unique identifier
- `email`: Admin email (unique)
- `password_hash`: Hashed password (bcrypt)
- `role`: User role (admin, super_admin)
- `created_at`: Account creation timestamp
- `updated_at`: Last update timestamp

---

### events

Events for which certificates are issued.

```sql
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_events_created_by ON events(created_by);
CREATE INDEX idx_events_event_date ON events(event_date);
```

**Fields:**
- `id`: Unique identifier
- `title`: Event name
- `description`: Event details
- `event_date`: Date of the event
- `created_by`: Reference to admin who created it
- `created_at`: Record creation timestamp
- `updated_at`: Last update timestamp

---

### participants

Individuals who participated in events.

```sql
CREATE TABLE participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  cnic VARCHAR(15) NOT NULL,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(cnic, event_id)
);

CREATE INDEX idx_participants_cnic ON participants(cnic);
CREATE INDEX idx_participants_email ON participants(email);
CREATE INDEX idx_participants_event_id ON participants(event_id);
```

**Fields:**
- `id`: Unique identifier
- `name`: Full name of participant
- `email`: Contact email
- `cnic`: National ID (13-15 digits)
- `event_id`: Reference to event
- `created_at`: Record creation timestamp

**Constraints:**
- `UNIQUE(cnic, event_id)`: One participant per event (no duplicates)

---

### certificates

Certificate metadata (certificates generated on-demand).

```sql
CREATE TABLE certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_id UUID REFERENCES participants(id) ON DELETE CASCADE,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  certificate_id VARCHAR(50) UNIQUE NOT NULL,
  issued_at TIMESTAMP DEFAULT NOW(),
  verified_count INTEGER DEFAULT 0,
  last_verified_at TIMESTAMP
);

CREATE UNIQUE INDEX idx_certificates_certificate_id ON certificates(certificate_id);
CREATE INDEX idx_certificates_participant_id ON certificates(participant_id);
CREATE INDEX idx_certificates_event_id ON certificates(event_id);
```

**Fields:**
- `id`: Internal unique identifier
- `participant_id`: Reference to participant
- `event_id`: Reference to event
- `certificate_id`: Public-facing unique ID (for verification)
- `issued_at`: Certificate issue timestamp
- `verified_count`: Number of times verified via QR
- `last_verified_at`: Last verification timestamp

**Note:** No `certificate_url` field - certificates are generated on-demand.

---

## Relationships

1. **users → events**: One-to-Many
   - One admin can create multiple events

2. **events → participants**: One-to-Many
   - One event can have multiple participants

3. **participants → certificates**: One-to-One
   - Each participant gets one certificate per event

4. **events → certificates**: One-to-Many
   - One event can have multiple certificates

---

## Indexes

Performance-critical indexes:

- `idx_users_email`: Fast admin login
- `idx_participants_cnic`: Fast certificate search by CNIC
- `idx_participants_email`: Fast certificate search by email
- `idx_certificates_certificate_id`: Fast QR verification lookup
- `idx_events_created_by`: Admin dashboard queries
- `idx_participants_event_id`: Event-based queries

---

## Sample Data

### users
```sql
INSERT INTO users (email, password_hash, role) VALUES
('admin@certifythem.com', '$2b$10$...', 'admin');
```

### events
```sql
INSERT INTO events (title, description, event_date, created_by) VALUES
('Web Development Workshop', 'Full-stack development training', '2026-03-15', 'user-uuid');
```

### participants
```sql
INSERT INTO participants (name, email, cnic, event_id) VALUES
('Ahmed Ali', 'ahmed@example.com', '12345-6789012-3', 'event-uuid');
```

### certificates
```sql
INSERT INTO certificates (participant_id, event_id, certificate_id) VALUES
('participant-uuid', 'event-uuid', 'CERT-2026-ABC123');
```

---

## Migration Strategy

1. Create tables in order: users → events → participants → certificates
2. Apply indexes after initial data load
3. Enable Row Level Security (RLS) in Supabase
4. Set up foreign key constraints

---

## Backup & Recovery

- Supabase automatic daily backups
- Point-in-time recovery available
- Export critical data periodically
