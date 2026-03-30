# Implementation Guide

## Project Setup

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Supabase account
- Vercel account (for deployment)
- Git

### Initial Setup

```bash
# Clone repository
git clone <repository-url>
cd certifythem

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

Create `.env.local`:

```env
# Database
DATABASE_URL=postgresql://[user]:[password]@[host]:[port]/[database]
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Authentication
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Database Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Note down project URL and API keys

### 2. Run Migrations

Create migration file: `supabase/migrations/001_initial_schema.sql`

```sql
-- Create users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create events table
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  created_by UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Create participants table
CREATE TABLE participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  cnic VARCHAR(15) NOT NULL,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(cnic, event_id)
);

-- Create certificates table
CREATE TABLE certificates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  participant_id UUID REFERENCES participants(id) ON DELETE CASCADE,
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  certificate_id VARCHAR(50) UNIQUE NOT NULL,
  issued_at TIMESTAMP DEFAULT NOW(),
  verified_count INTEGER DEFAULT 0,
  last_verified_at TIMESTAMP
);

-- Create indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_events_created_by ON events(created_by);
CREATE INDEX idx_events_event_date ON events(event_date);
CREATE INDEX idx_participants_cnic ON participants(cnic);
CREATE INDEX idx_participants_email ON participants(email);
CREATE INDEX idx_participants_event_id ON participants(event_id);
CREATE UNIQUE INDEX idx_certificates_certificate_id ON certificates(certificate_id);
CREATE INDEX idx_certificates_participant_id ON certificates(participant_id);
CREATE INDEX idx_certificates_event_id ON certificates(event_id);
```

Apply migration:
```bash
npx supabase db push
```

---

## Project Structure

```
certifythem/
├── app/
│   ├── (admin)/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── events/
│   │   │   ├── page.tsx
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── new/
│   │   │       └── page.tsx
│   │   ├── participants/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── (public)/
│   │   ├── search/
│   │   │   └── page.tsx
│   │   ├── verify/
│   │   │   └── [certificate_id]/
│   │   │       └── page.tsx
│   │   └── layout.tsx
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   └── route.ts
│   │   │   └── logout/
│   │   │       └── route.ts
│   │   ├── events/
│   │   │   ├── route.ts
│   │   │   └── [id]/
│   │   │       └── route.ts
│   │   ├── participants/
│   │   │   ├── upload/
│   │   │   │   └── route.ts
│   │   │   └── route.ts
│   │   ├── certificates/
│   │   │   ├── generate/
│   │   │   │   └── route.ts
│   │   │   └── [certificate_id]/
│   │   │       └── route.ts
│   │   ├── search/
│   │   │   └── route.ts
│   │   └── verify/
│   │       └── [certificate_id]/
│   │           └── route.ts
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── admin/
│   │   ├── Sidebar.tsx
│   │   ├── EventForm.tsx
│   │   ├── ParticipantUpload.tsx
│   │   └── Dashboard.tsx
│   ├── public/
│   │   ├── SearchForm.tsx
│   │   ├── CertificatePreview.tsx
│   │   └── VerificationResult.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       └── Card.tsx
├── lib/
│   ├── supabase.ts
│   ├── auth.ts
│   ├── certificate-generator.ts
│   ├── qr-generator.ts
│   └── utils.ts
├── types/
│   └── index.ts
├── public/
│   └── logo.png
└── docs/
    ├── prd.md
    ├── architecture.md
    ├── database-schema.md
    ├── api-documentation.md
    ├── features.md
    └── implementation-guide.md
```

---

## Implementation Steps

### Week 1: Foundation & Authentication

#### Day 1-2: Project Setup
- [ ] Initialize Next.js project
- [ ] Install dependencies
- [ ] Set up Supabase
- [ ] Configure environment variables
- [ ] Create database schema

#### Day 3-4: Authentication
- [ ] Create login page
- [ ] Implement authentication logic
- [ ] Set up middleware for protected routes
- [ ] Create admin layout

#### Day 5: Basic UI
- [ ] Design admin sidebar
- [ ] Create dashboard skeleton
- [ ] Set up Tailwind CSS
- [ ] Create reusable components

---

### Week 2: Event & Participant Management

#### Day 1-2: Event Management
- [ ] Create event form
- [ ] Implement event CRUD APIs
- [ ] Build event list page
- [ ] Add event detail page

#### Day 3-4: Participant Upload
- [ ] Create upload form
- [ ] Implement CSV/Excel parsing
- [ ] Add validation logic
- [ ] Build preview and error handling

#### Day 5: Participant Management
- [ ] Create participant list page
- [ ] Add search and filter
- [ ] Implement pagination

---

### Week 3: Certificate Generation

#### Day 1-2: Certificate Design
- [ ] Design certificate template
- [ ] Create PDF generation function
- [ ] Add QR code generation
- [ ] Test certificate rendering

#### Day 3-4: Certificate APIs
- [ ] Implement generation API
- [ ] Create download endpoint
- [ ] Add certificate metadata storage
- [ ] Test bulk generation

#### Day 5: Certificate Management
- [ ] Build certificate list in admin
- [ ] Add regeneration option
- [ ] Implement certificate preview

---

### Week 4: Public Portal & Verification

#### Day 1-2: Search Functionality
- [ ] Create search page
- [ ] Implement search API
- [ ] Add rate limiting
- [ ] Build result display

#### Day 3-4: Certificate Download
- [ ] Create certificate preview page
- [ ] Implement download functionality
- [ ] Add CNIC masking
- [ ] Test on mobile

#### Day 5: QR Verification
- [ ] Create verification page
- [ ] Implement verification API
- [ ] Design verification result UI
- [ ] Add verification tracking

---

### Week 5: Testing & Deployment

#### Day 1-2: Testing
- [ ] Test all admin features
- [ ] Test public search and download
- [ ] Test QR verification
- [ ] Fix bugs

#### Day 3-4: Optimization
- [ ] Optimize database queries
- [ ] Add loading states
- [ ] Improve error handling
- [ ] Test performance

#### Day 5: Deployment
- [ ] Deploy to Vercel
- [ ] Configure production environment
- [ ] Test production deployment
- [ ] Documentation

---

## Key Implementation Details

### 1. Certificate Generation

```typescript
// lib/certificate-generator.ts
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import QRCode from 'qrcode';

export async function generateCertificate(data: {
  participantName: string;
  eventTitle: string;
  eventDate: string;
  certificateId: string;
}) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([842, 595]); // A4 landscape
  
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  
  // Add certificate content
  page.drawText('Certificate of Participation', {
    x: 250,
    y: 500,
    size: 30,
    font: boldFont,
    color: rgb(0, 0, 0),
  });
  
  page.drawText(data.participantName, {
    x: 300,
    y: 400,
    size: 24,
    font: boldFont,
    color: rgb(0, 0.2, 0.6),
  });
  
  // Add QR code
  const qrCodeUrl = `${process.env.NEXT_PUBLIC_APP_URL}/verify/${data.certificateId}`;
  const qrCodeDataUrl = await QRCode.toDataURL(qrCodeUrl);
  const qrImage = await pdfDoc.embedPng(qrCodeDataUrl);
  
  page.drawImage(qrImage, {
    x: 700,
    y: 50,
    width: 100,
    height: 100,
  });
  
  return await pdfDoc.save();
}
```

### 2. CSV Upload Processing

```typescript
// lib/csv-parser.ts
import Papa from 'papaparse';

export async function parseCSV(file: File) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const validated = results.data.map((row: any, index: number) => {
          const errors = [];
          
          if (!row.name) errors.push('Name is required');
          if (!row.email || !isValidEmail(row.email)) {
            errors.push('Valid email is required');
          }
          if (!row.cnic || !isValidCNIC(row.cnic)) {
            errors.push('Valid CNIC is required');
          }
          
          return {
            row: index + 1,
            data: row,
            errors,
            valid: errors.length === 0,
          };
        });
        
        resolve(validated);
      },
      error: reject,
    });
  });
}
```

### 3. Rate Limiting

```typescript
// lib/rate-limit.ts
import { LRUCache } from 'lru-cache';

const rateLimit = new LRUCache({
  max: 500,
  ttl: 60000, // 1 minute
});

export function checkRateLimit(ip: string, limit: number = 10) {
  const tokenCount = (rateLimit.get(ip) as number) || 0;
  
  if (tokenCount >= limit) {
    return { success: false, remaining: 0 };
  }
  
  rateLimit.set(ip, tokenCount + 1);
  return { success: true, remaining: limit - tokenCount - 1 };
}
```

---

## Testing Strategy

### Unit Tests
- Certificate generation
- CSV parsing
- Validation functions
- QR code generation

### Integration Tests
- API endpoints
- Database operations
- Authentication flow

### E2E Tests
- Admin workflow
- Certificate search
- QR verification

---

## Deployment

### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Environment Variables in Vercel
1. Go to project settings
2. Add all environment variables
3. Redeploy

### Post-Deployment
- Test all features in production
- Monitor error logs
- Set up analytics
- Configure custom domain

---

## Maintenance

### Regular Tasks
- Database backups
- Monitor API usage
- Check error logs
- Update dependencies

### Performance Monitoring
- Response times
- Database query performance
- Certificate generation speed
- User engagement metrics
