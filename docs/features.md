# Features Documentation

## Overview

CertifyThem – Himmatkaar provides comprehensive certificate management with two main user interfaces: Admin Panel and Public Portal.

---

## Admin Features

### 1. Authentication & Authorization

#### Login System
- Secure email/password authentication
- Session management
- Password hashing with bcrypt
- Protected routes with middleware

#### Role-Based Access
- Admin role for event management
- Super admin role (future)
- Permission-based feature access

---

### 2. Dashboard

#### Statistics Overview
- Total events created
- Total participants registered
- Total certificates issued
- Recent activity feed

#### Quick Actions
- Create new event
- Upload participants
- View recent certificates
- Download reports (future)

#### Visual Analytics (Future)
- Charts for certificate distribution
- Event participation trends
- Monthly statistics

---

### 3. Event Management

#### Create Event
**Fields:**
- Event title (required)
- Description (optional)
- Event date (required)

**Validations:**
- Title: 3-255 characters
- Date: Valid date format
- Description: Max 1000 characters

#### View Events
- List all events in table format
- Sortable columns (date, title, participants)
- Search/filter functionality
- Pagination support

#### Edit Event
- Update event details
- Modify date and description
- Cannot edit if certificates issued (optional restriction)

#### Delete Event
- Soft delete with confirmation
- Cascades to participants and certificates
- Archive option (future)

---

### 4. Participant Management

#### Bulk Upload

**Supported Formats:**
- CSV (.csv)
- Excel (.xlsx, .xls)

**Required Columns:**
- name
- email
- cnic

**Upload Process:**
1. Select event
2. Upload file
3. System validates data
4. Preview with error highlights
5. Confirm and import

**Validations:**
- CNIC format: 13-15 digits (with or without dashes)
- Email format: Valid email pattern
- Duplicate check: CNIC unique per event
- Required fields: All columns must have values

**Error Handling:**
- Row-level error reporting
- Skip invalid rows option
- Download error report
- Retry failed imports

#### Manual Entry
- Add single participant via form
- Same validation rules
- Immediate feedback

#### View Participants
- List all participants for an event
- Search by name, email, or CNIC
- Export to CSV/Excel
- Bulk actions (delete, regenerate certificate)

---

### 5. Certificate Generation

#### Bulk Generation
- Generate certificates for all event participants
- Background processing for large batches
- Progress indicator
- Completion notification

#### Certificate Design
**Included Elements:**
- Participant name (centered, prominent)
- Event title
- Event date
- Certificate ID (unique)
- QR code (bottom right)
- Organization logo (optional)
- Signature (optional)

**Template Customization (Future):**
- Multiple templates
- Custom branding
- Color schemes
- Font selection

#### Certificate ID Format
```
CERT-{YEAR}-{RANDOM_STRING}
Example: CERT-2026-ABC123XYZ
```

---

## Public Features

### 6. Certificate Search

#### Search Interface
- Clean, minimal design
- Single search input
- Auto-detect CNIC or email
- Mobile-responsive

#### Search Methods

**By CNIC:**
```
Format: 12345-6789012-3
Alternative: 1234567890123
```

**By Email:**
```
Format: user@example.com
```

#### Search Results

**If Found:**
- Display participant name
- Show event details
- Certificate preview thumbnail
- Download button
- View full certificate button

**If Not Found:**
- Friendly error message
- Suggestions for correction
- Contact support link

#### Rate Limiting
- 10 searches per minute per IP
- Prevents abuse
- Clear error message when limited

---

### 7. Certificate Preview & Download

#### Preview
- Full-screen certificate view
- High-resolution rendering
- Zoom in/out functionality
- Print option

#### Download
- PDF format
- Filename: `certificate-{CERTIFICATE_ID}.pdf`
- Optimized file size
- Print-ready quality

#### Sharing (Future)
- Share via email
- Social media sharing
- Generate shareable link

---

### 8. QR Code Verification

#### QR Code on Certificate
**Location:** Bottom right corner

**Content:** Verification URL
```
https://certifythem.vercel.app/verify/CERT-2026-ABC123XYZ
```

**Size:** 2cm x 2cm (scannable from 30cm distance)

#### Verification Process

**Step 1: Scan QR Code**
- User scans with any QR scanner app
- Redirects to verification page

**Step 2: Verification Page**
- Displays certificate status
- Shows certificate details if valid
- Error message if invalid

**Step 3: Verification Result**

**Valid Certificate:**
```
✓ Certificate Verified

Certificate ID: CERT-2026-ABC123XYZ
Participant: Ahmed Ali
Event: Web Development Workshop
Date: March 15, 2026
Issued: March 16, 2026

This certificate is authentic and issued by CertifyThem.
```

**Invalid Certificate:**
```
✗ Certificate Not Found

This certificate ID does not exist in our system.
Please verify the QR code and try again.

If you believe this is an error, contact support.
```

#### Verification Tracking
- Count verification attempts
- Log verification timestamps
- Analytics for popular certificates (future)

#### Security Features
- Unique certificate IDs (UUID-based)
- Tamper-proof verification
- No certificate modification possible
- Audit trail (future)

---

## Additional Features

### 9. Search Optimization

#### Indexing
- Database indexes on CNIC and email
- Fast query response (<1 second)
- Optimized for large datasets

#### Caching (Future)
- Cache frequent searches
- Redis integration
- Reduce database load

---

### 10. Security Features

#### Data Protection
- CNIC masking in public views
  - Display: `XXXXX-XXXX012-3`
  - Full CNIC only in admin panel
- Email masking option
- Secure password storage

#### API Security
- Rate limiting on all endpoints
- CORS configuration
- SQL injection prevention
- XSS protection

#### Certificate Security
- Unique IDs prevent duplication
- QR verification ensures authenticity
- No certificate editing after issuance

---

### 11. Mobile Responsiveness

#### Admin Panel
- Responsive tables
- Touch-friendly buttons
- Mobile navigation menu
- Optimized forms

#### Public Portal
- Mobile-first design
- Easy search on small screens
- Readable certificates on mobile
- QR scanning optimized

---

## Future Enhancements (Phase 2)

### Email Delivery
- Automatic email on certificate generation
- Email templates
- Bulk email sending
- Delivery tracking

### Multi-Admin Support
- Team collaboration
- Role hierarchy
- Activity logs
- Permission management

### Certificate Reissue
- Lost certificate recovery
- Update participant details
- Regenerate with corrections

### Analytics Dashboard
- Certificate download statistics
- Popular events
- Verification trends
- User engagement metrics

### Public Verification Page
- Standalone verification portal
- Batch verification
- Verification history
- Certificate gallery (optional)

### Advanced Search
- Filter by event
- Date range search
- Batch certificate download
- Advanced filters

### Notifications
- Real-time notifications
- Email alerts
- SMS notifications (optional)
- Push notifications

### API Access
- Public API for integrations
- Webhook support
- Developer documentation
- API keys management
