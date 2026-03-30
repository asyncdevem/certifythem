# CertifyThem – Himmatkaar

A modern, scalable certificate issuance and verification platform that automates certificate generation, enables instant verification via QR codes, and provides self-service certificate retrieval.

## Features

- **Automated Certificate Generation**: Bulk generate certificates from CSV/Excel uploads
- **QR Code Verification**: Each certificate includes a QR code for instant authenticity verification
- **Self-Service Portal**: Users can search and download certificates using CNIC or email
- **Admin Dashboard**: Comprehensive event and participant management
- **Secure & Scalable**: Built with Next.js and Supabase, hosted on Vercel

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React, Tailwind CSS
- **Backend**: Next.js Server Actions & API Routes
- **Database**: Supabase (PostgreSQL)
- **Hosting**: Vercel
- **Certificate Generation**: pdf-lib, qrcode

## Quick Start

### Prerequisites

- Node.js 18+
- Supabase account
- Vercel account (for deployment)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd certifythem

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

Create `.env.local` with the following:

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

### Database Setup

Run the migration script in Supabase:

```bash
npx supabase db push
```

See [docs/database-schema.md](docs/database-schema.md) for the complete schema.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Project Structure

```
certifythem/
├── app/                    # Next.js app directory
│   ├── (admin)/           # Admin panel routes
│   ├── (public)/          # Public portal routes
│   └── api/               # API routes
├── components/            # React components
├── lib/                   # Utility functions
├── docs/                  # Documentation
│   ├── prd.md
│   ├── architecture.md
│   ├── database-schema.md
│   ├── api-documentation.md
│   ├── features.md
│   └── implementation-guide.md
└── public/                # Static assets
```

## Documentation

- [Product Requirements Document](docs/prd.md)
- [System Architecture](docs/architecture.md)
- [Database Schema](docs/database-schema.md)
- [API Documentation](docs/api-documentation.md)
- [Features Guide](docs/features.md)
- [Implementation Guide](docs/implementation-guide.md)

## Key Features

### For Admins
- Create and manage events
- Bulk upload participants via CSV/Excel
- Automatic certificate generation
- Dashboard with statistics
- Participant management

### For Users
- Search certificates by CNIC or email
- Preview and download certificates
- QR code verification
- Mobile-responsive interface

### Security
- Password hashing with bcrypt
- Protected admin routes
- Rate limiting on search API
- CNIC masking in public views
- Unique certificate IDs with QR verification

## API Endpoints

### Admin APIs
- `POST /api/auth/login` - Admin login
- `GET /api/events` - List events
- `POST /api/events` - Create event
- `POST /api/participants/upload` - Bulk upload
- `POST /api/certificates/generate` - Generate certificates

### Public APIs
- `GET /api/search?query={cnic_or_email}` - Search certificate
- `GET /api/certificate/[id]` - Download certificate
- `GET /api/verify/[certificate_id]` - Verify certificate via QR

See [API Documentation](docs/api-documentation.md) for complete details.

## Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

Configure environment variables in Vercel dashboard before deployment.

## Development Roadmap

### Phase 1 (Current)
- ✅ Event management
- ✅ Participant upload
- ✅ Certificate generation
- ✅ QR verification
- ✅ Search functionality

### Phase 2 (Planned)
- Email certificate delivery
- Multi-admin support
- Certificate reissue system
- Analytics dashboard
- Public verification portal

## Contributing

Contributions are welcome! Please read the documentation before submitting PRs.

## License

[MIT License](LICENSE)

## Support

For issues and questions, please open an issue on GitHub or contact support.

---

Built with ❤️ using Next.js and Supabase
