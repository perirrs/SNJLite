# SNJLite — ServiceNow Job Platform

A lightweight, full-stack job posting and application platform built exclusively for the ServiceNow ecosystem.

## What It Does

**Employers / Recruiters can:**
- Post ServiceNow jobs with module tags, salary, experience level
- View all applicants for each job
- Move candidates through the recruitment pipeline: Applied → Viewed → Shortlisted → Interview → Offer / Rejected
- Add internal notes on each applicant
- Pause or close job postings

**Candidates can:**
- Browse and search jobs filtered by SN module, type, level, location
- View job details and apply with a cover letter + CV URL
- Track all application statuses in one dashboard
- Build a profile with SN modules, certifications, skills, and CV link

## Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, React Router v6 |
| **Backend** | Node.js, Express.js |
| **Database** | PostgreSQL (Azure Database for PostgreSQL Flexible Server) |
| **Auth** | JWT (jsonwebtoken) + bcryptjs |
| **File Storage** | Azure Blob Storage (optional, for CV uploads) |
| **Hosting** | Azure App Service (Node.js + React build served together) |

## Project Structure

```
SNJLite/
├── client/          # React + Vite frontend
│   └── src/
│       ├── components/   Navbar, JobCard, StatusBadge, MultiSelect...
│       ├── pages/        Home, Jobs, JobDetail, auth/, employer/, candidate/
│       ├── contexts/     AuthContext (JWT management)
│       └── utils/        api.js (axios), constants.js (SN modules, etc.)
├── server/          # Node.js + Express backend
│   └── src/
│       ├── routes/       auth, jobs, applications, profile, upload
│       ├── middleware/   auth.js (JWT verify + RBAC)
│       └── db/           index.js, schema.sql, seed.sql, init.js
└── infra/           # Azure deployment docs + GitHub Actions workflow
```

## Quick Start

```bash
# Install all dependencies
npm run install:all

# Set up environment
cp server/.env.example server/.env
# Edit server/.env with your PostgreSQL connection string and JWT secret

# Initialize database
cd server && npm run db:init -- --seed

# Run in development
cd .. && npm run dev
```

Visit `http://localhost:5173`

**Demo accounts (password: `Password123!`)**
- Employer: `ibm@example.com`
- Candidate: `john.doe@example.com`

## Azure Deployment

See [`infra/AZURE_SETUP.md`](infra/AZURE_SETUP.md) for full step-by-step Azure deployment guide.

**Infrastructure needed (3 resources):**
1. Azure App Service (B2) — hosts Node.js API + React build
2. Azure Database for PostgreSQL Flexible Server (B1ms) — the database
3. Azure Blob Storage — optional, for CV file uploads

**Estimated cost: ~£38/month**

## User Roles & Permissions

| Feature | Employer | Candidate | Guest |
|---|:---:|:---:|:---:|
| Browse jobs | ✅ | ✅ | ✅ |
| View job detail | ✅ | ✅ | ✅ |
| Post a job | ✅ | — | — |
| Apply to a job | — | ✅ | — |
| View my applicants | ✅ | — | — |
| Update application status | ✅ | — | — |
| Add recruiter notes | ✅ | — | — |
| Track my applications | — | ✅ | — |
| Edit my profile | — | ✅ | — |
| Withdraw application | — | ✅ | — |

## API Endpoints

```
POST   /api/auth/register          Register new user
POST   /api/auth/login             Login
GET    /api/auth/me                Get current user

GET    /api/jobs                   List jobs (public, with filters)
GET    /api/jobs/:id               Job detail
POST   /api/jobs                   Create job (employer)
PUT    /api/jobs/:id               Update job (employer)
DELETE /api/jobs/:id               Delete job (employer)
GET    /api/jobs/employer/mine     Employer's own jobs

POST   /api/applications/jobs/:id  Apply to job (candidate)
GET    /api/applications/mine      My applications (candidate)
GET    /api/applications/jobs/:id  Job applicants (employer)
PUT    /api/applications/:id/status  Update status (employer)
PUT    /api/applications/:id/withdraw  Withdraw (candidate)

GET    /api/profile                Candidate profile
PUT    /api/profile                Update candidate profile
GET    /api/profile/employer       Employer profile
PUT    /api/profile/employer       Update employer profile

POST   /api/upload/cv              Upload CV to Azure Blob Storage
```

## ServiceNow Modules Supported

ITSM · ITOM · ITAM · HRSD · CSM · FSM · GRC · SecOps · SPM · App Engine ·
Integration Hub · Now Assist · CMDB · Flow Designer · Creator Workflows · Discovery · TSOM
