# SaaS Starter Kit

[![CI](https://github.com/CallReef/saas-starter-kit/actions/workflows/ci.yml/badge.svg)](https://github.com/CallReef/saas-starter-kit/actions/workflows/ci.yml)

A comprehensive full-stack SaaS application built with FastAPI, React, and Stripe integration.

> **Latest Update**: Upgraded to Next.js 16.0.1 and React 19.2.0 for improved performance and developer experience.

## 🚀 Features

- **Authentication System**: JWT-based auth with OAuth (Google/GitHub)
- **Role-Based Access Control**: Admin and user roles
- **Stripe Billing**: Subscription management with webhooks
- **Teams & Collaboration**: Multi-tenant team management
- **Admin Dashboard**: Analytics and revenue tracking
- **Modern UI**: Next.js 16 (App Router) with React 19 and Tailwind CSS

## 🛠 Tech Stack

### Backend

- FastAPI (Python web framework)
- PostgreSQL (Database)
- SQLAlchemy (ORM)
- Alembic (Migrations)
- Stripe (Payment processing)
- JWT (Authentication)

### Frontend

- React 19.2.0
- Next.js 16.0.1 (Full-stack framework)
- Tailwind CSS (Styling)
- TypeScript (Type safety)
- Axios (HTTP client)

## 🏃‍♂️ Quick Start

### Prerequisites

- Python 3.11+
- Node.js 18+
- PostgreSQL 14+
- Bun or npm (frontend package manager)
- Docker & Docker Compose

### Option 1: Automated Setup (Recommended)

```bash
# Clone the repository
git clone https://github.com/CallReef/saas-starter-kit.git
cd saas-starter-kit

# Run the setup script
./scripts/setup.sh

# Start development servers
docker-compose up
```

### Option 2: Manual Setup

#### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate            # Windows: venv\Scripts\activate
pip install -e .                    # installs the backend and its dependencies
cp .env.example .env
# Update .env with your configuration
alembic upgrade head
uvicorn app.main:app --reload       # API on http://localhost:8000
```

#### Frontend Setup
```bash
cd frontend
bun install                        # or: npm install
cp .env.local.example .env.local
# Update .env.local with your configuration
bun run dev                        # or: npm run dev
```

#### Database Setup
```bash
# Using Docker
docker-compose up -d db

# Or install PostgreSQL locally and create database
createdb saas_starter_kit
```

## 📁 Project Structure

```
saas-starter-kit/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── api/            # API routes
│   │   ├── core/           # Core configuration
│   │   ├── models/         # Database models
│   │   ├── schemas/        # Pydantic schemas
│   │   └── services/       # Business logic
│   ├── alembic/            # Database migrations
│   └── tests/              # Backend tests
├── frontend/               # Next.js frontend
│   ├── src/
│   │   ├── app/            # Next.js App Router pages
│   │   ├── components/     # Reusable components
│   │   ├── lib/            # Utility functions
│   │   └── hooks/          # Custom hooks
│   └── public/             # Static assets
└── docker-compose.yml      # Development environment
```

## 🔧 Development

### Running Tests

```bash
# Backend tests (pytest)
cd backend && python -m pytest tests/ -v

# Frontend tests (jest)
cd frontend && npm test
```

### Continuous Integration

Every push runs the backend test suite, the frontend unit tests and a production
build in GitHub Actions - see the badge at the top of this file. The workflow
lives in [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

### Database Migrations

```bash
cd backend
alembic revision --autogenerate -m "Description"
alembic upgrade head
```

## 🚀 Deployment

The application is containerized and ready for deployment on platforms like Railway, Render, or Heroku.

### Using Docker Compose
```bash
# Deploy with the provided script
./scripts/deploy.sh

# Or manually
docker-compose up -d --build
```

### Environment Variables
Make sure to set the following environment variables in production:

**Backend (.env):**
- `DATABASE_URL` - PostgreSQL connection string
- `SECRET_KEY` - JWT secret key
- `STRIPE_SECRET_KEY` - Stripe secret key
- `STRIPE_WEBHOOK_SECRET` - Stripe webhook secret
- `SENDGRID_API_KEY` - SendGrid API key

**Frontend (.env.local):**
- `NEXT_PUBLIC_API_URL` - Backend API URL
- `NEXTAUTH_SECRET` - NextAuth secret
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` - Stripe publishable key

## 📸 Live demo

Screenshots captured from a local run of this project:

[![saas-starter-kit demo](https://callreef-demos.space.mcode.io/assets/saas-starter-kit.png)](https://callreef-demos.space.mcode.io)

**[View the full demo gallery →](https://callreef-demos.space.mcode.io)** — the other projects in this portfolio are captured there too.

## 📄 License

MIT License - see LICENSE file for details.

