# System Architecture

## Overview

CertifyThem – Himmatkaar is built using a modern, serverless architecture optimized for scalability and performance.

## Tech Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (optional)
- **State Management**: React Server Components + Client Components

### Backend
- **API Layer**: Next.js Server Actions + API Routes
- **Runtime**: Node.js (Vercel Edge Functions where applicable)

### Database
- **Provider**: Supabase
- **Type**: PostgreSQL
- **Features Used**:
  - Database (PostgreSQL)
  - Authentication (optional)
  - Row Level Security (RLS)

### Hosting & Deployment
- **Platform**: Vercel
- **CI/CD**: Automatic deployments via Git integration
- **Environment**: Production, Preview, Development

### Certificate Generation
- **Library**: pdf-lib or @react-pdf/renderer
- **QR Code**: qrcode or react-qr-code
- **Generation**: On-demand (no storage)

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         Client Layer                         │
│  (Next.js App Router - React Server/Client Components)      │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ├─── Admin Interface
                      │    ├─ Dashboard
                      │    ├─ Event Management
                      │    ├─ Participant Upload
                      │    └─ Certificate Generation
                      │
                      └─── Public Interface
                           ├─ Certificate Search
                           ├─ Certificate Preview
                           ├─ Certificate Download
                           └─ QR Verification
                      │
┌─────────────────────┴───────────────────────────────────────┐
│                      Application Layer                       │
│         (Next.js Server Actions + API Routes)               │
└─────────────────────┬───────────────────────────────────────┘
                      │
                      ├─── Authentication
                      ├─── Business Logic
                      ├─── Data Validation
                      └─── Certificate Generation
                      │
┌─────────────────────┴───────────────────────────────────────┐
│                        Data Layer                            │
│                  (Supabase PostgreSQL)                       │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### Admin Flow: Certificate Generation
1. Admin uploads CSV/Excel with participant data
2. Server validates data (CNIC uniqueness, email format)
3. Data inserted into Supabase (events, participants tables)
4. Certificate metadata created (certificate_id generated)
5. Admin dashboard updated with statistics

### User Flow: Certificate Retrieval
1. User enters CNIC or email in search form
2. Server queries Supabase for matching participant
3. If found, certificate generated on-demand with:
   - Participant details
   - Event information
   - Unique certificate ID
   - QR code (verification URL)
4. Certificate rendered as PDF and sent to client

### Verification Flow: QR Code Scan
1. User scans QR code on certificate
2. Redirects to `/verify/{certificate_id}`
3. Server queries database for certificate validity
4. Displays verification result with certificate details

## Security Architecture

### Authentication
- Admin routes protected with middleware
- Session-based or JWT authentication
- Secure password hashing (bcrypt)

### Data Protection
- CNIC masking in public views
- Rate limiting on search endpoints
- SQL injection prevention (parameterized queries)
- CORS configuration

### Certificate Security
- Unique certificate IDs (UUID v4)
- QR code contains verification URL
- Tamper-proof verification system

## Performance Optimization

### Database
- Indexed columns: `cnic`, `email`, `certificate_id`
- Connection pooling via Supabase
- Efficient queries with proper joins

### Certificate Generation
- On-demand generation (no storage overhead)
- Streaming PDF response
- Caching for repeated requests (optional)

### Frontend
- Server-side rendering (SSR) for SEO
- Static generation for public pages
- Image optimization with Next.js Image

## Scalability Considerations

- Serverless architecture (auto-scaling)
- Database connection limits managed by Supabase
- Batch processing for bulk uploads
- Background jobs for large certificate generations (future)

## Monitoring & Logging

- Vercel Analytics for performance
- Error tracking (Sentry - optional)
- Database query monitoring via Supabase dashboard
- API endpoint logging
