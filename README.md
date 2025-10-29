# SaaS Starter Kit

A comprehensive full-stack SaaS application built with FastAPI, React, and Stripe integration.

> **Latest Update**: Upgraded to Next.js 16.0.1 and React 19.2.0 for improved performance and developer experience.

## 🚀 Features

- **Authentication System**: JWT-based auth with OAuth (Google/GitHub)
- **Role-Based Access Control**: Admin and user roles
- **Stripe Billing**: Subscription management with webhooks
- **Teams & Collaboration**: Multi-tenant team management
- **Admin Dashboard**: Analytics and revenue tracking
- **Modern UI**: React + Vite + Tailwind CSS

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
- Bun (package manager)
- Docker & Docker Compose

### Option 1: Automated Setup (Recommended)

```bash
# Clone the repository
git clone <your-repo-url>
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
bun install
cp .env.example .env
# Update .env with your configuration
alembic upgrade head
bun run dev
```

#### Frontend Setup
```bash
cd frontend
bun install
cp .env.local.example .env.local
# Update .env.local with your configuration
bun run dev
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
# Backend tests
cd backend && bun run test

# Frontend tests
cd frontend && bun run test
```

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

## 📄 License

MIT License - see LICENSE file for details.
